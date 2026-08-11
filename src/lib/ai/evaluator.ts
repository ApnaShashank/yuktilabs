import { getGroqClient, rotateGroqKey } from "./groq";
import { countWords } from "./word-count";
import { generateAnswerHash } from "./hashes";
import { SYSTEM_EVALUATION_INSTRUCTIONS } from "./prompts/written-evaluation";
import { calculateWeightedScore } from "./scoring";
import { connectToDatabase } from "../db";
import { ObjectId } from "mongodb";

// Configurable pricing configuration per million tokens
export const MODEL_PRICING: Record<string, { inputPricePerMillion: number; outputPricePerMillion: number; cachedInputPricePerMillion: number }> = {
  "openai/gpt-oss-20b": { inputPricePerMillion: 0.15, outputPricePerMillion: 0.60, cachedInputPricePerMillion: 0.075 },
  "llama-3.1-8b-instant": { inputPricePerMillion: 0.05, outputPricePerMillion: 0.08, cachedInputPricePerMillion: 0.025 },
  "default": { inputPricePerMillion: 0.15, outputPricePerMillion: 0.60, cachedInputPricePerMillion: 0.075 }
};

export async function evaluateWrittenAnswer(
  attemptId: string,
  userId: string,
  assessmentSlug: string,
  questionId: string,
  answer: string
): Promise<any> {
  const { db } = await connectToDatabase();
  
  // 1. Get the Question and Assessment
  const question = await db.collection("questions").findOne({ id: questionId, assessmentSlug });
  if (!question) {
    throw new Error(`Question ${questionId} not found in assessment ${assessmentSlug}`);
  }

  const assess = await db.collection("assessments").findOne({ slug: assessmentSlug });
  const level = assess?.level || assess?.difficulty || "Beginner";

  // 2. Determine word limits (overrides vs defaults)
  let minWords = question.minWords;
  let maxWords = question.maxWords;
  if (minWords === undefined || minWords === null) {
    minWords = level.toLowerCase() === "advanced" ? 50 : level.toLowerCase() === "intermediate" ? 30 : 20;
  }
  if (maxWords === undefined || maxWords === null) {
    maxWords = level.toLowerCase() === "advanced" ? 200 : level.toLowerCase() === "intermediate" ? 150 : 100;
  }

  // 3. Word Count Validation
  const wordCount = countWords(answer);
  const normalizedAnswer = (answer || "").trim();

  // If answer is below minimum, fail immediately with 0 score (no Groq call)
  if (wordCount < minWords) {
    const feedback = `Your answer is too short. Please provide at least ${minWords} words.`;
    const emptyEval = {
      attemptId,
      userId,
      assessmentSlug,
      questionId,
      answer: normalizedAnswer,
      wordCount,
      technicalCorrectness: 0,
      conceptCoverage: 0,
      relevance: 0,
      clarity: 0,
      answerLengthScore: 0,
      finalScore: 0,
      passed: false,
      conceptsCovered: [],
      missingConcepts: question.expectedConcepts || [],
      technicalErrors: ["Answer does not meet minimum word count requirements."],
      feedback,
      evaluationStatus: "COMPLETED",
      model: "system-local-validator",
      evaluationVersion: "v1",
      inputTokens: 0,
      outputTokens: 0,
      totalTokens: 0,
      evaluatedAt: new Date(),
      evaluationDurationMs: 0,
      answerHash: generateAnswerHash(attemptId, questionId, normalizedAnswer)
    };

    await db.collection("written_evaluations").replaceOne(
      { attemptId, questionId },
      emptyEval,
      { upsert: true }
    );
    return emptyEval;
  }

  // 4. Duplicate Evaluation Check
  const answerHash = generateAnswerHash(attemptId, questionId, normalizedAnswer);
  const existing = await db.collection("written_evaluations").findOne({ answerHash });
  if (existing && existing.evaluationStatus === "COMPLETED") {
    // Re-link to the new attemptId if it differs, but keep the values
    if (existing.attemptId !== attemptId) {
      const cloned = {
        ...existing,
        _id: undefined,
        attemptId,
        evaluatedAt: new Date()
      };
      await db.collection("written_evaluations").replaceOne({ attemptId, questionId }, cloned, { upsert: true });
      return cloned;
    }
    return existing;
  }

  // 5. Check AI limits (Daily/Monthly limits from Admin)
  const limitSettings = await db.collection("settings").findOne({ key: "ai_limits" });
  const dailyLimit = limitSettings?.dailyLimit || 500;
  const monthlyLimit = limitSettings?.monthlyLimit || 15000;

  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);
  const monthStart = new Date();
  monthStart.setDate(1);
  monthStart.setHours(0, 0, 0, 0);

  const todayCount = await db.collection("written_evaluations").countDocuments({
    evaluatedAt: { $gte: todayStart },
    evaluationStatus: "COMPLETED",
    model: { $ne: "system-local-validator" }
  });

  const monthCount = await db.collection("written_evaluations").countDocuments({
    evaluatedAt: { $gte: monthStart },
    evaluationStatus: "COMPLETED",
    model: { $ne: "system-local-validator" }
  });

  if (todayCount >= dailyLimit || monthCount >= monthlyLimit) {
    throw new Error("AI evaluation capacity reached. Please try again later.");
  }

  // 6. Execute Call with Retry Logic
  const maxRetries = limitSettings?.maxRetries || 3;
  let attemptCount = 0;
  let lastError: any = null;
  const model = process.env.GROQ_MODEL || "openai/gpt-oss-20b";

  // Upsert a record as PROCESSING
  await db.collection("written_evaluations").updateOne(
    { attemptId, questionId },
    {
      $set: {
        attemptId,
        userId,
        assessmentSlug,
        questionId,
        answer: normalizedAnswer,
        wordCount,
        evaluationStatus: "PROCESSING",
        evaluatedAt: new Date()
      }
    },
    { upsert: true }
  );

  while (attemptCount < maxRetries) {
    const startTime = Date.now();
    try {
      const groq = getGroqClient();
      const promptContent = `
QUESTION: "${question.prompt}"
EXPECTED CONCEPTS: "${(question.expectedConcepts || []).join(", ")}"
EVALUATION CRITERIA: "${question.evaluationCriteria || ""}"
MUST MENTION: "${(question.mustMention || []).join(", ")}"
MIN WORDS: ${minWords}
MAX WORDS: ${maxWords}

USER ANSWER TO EVALUATE:
"${normalizedAnswer}"
`;

      const completion = await groq.chat.completions.create({
        model: model === "openai/gpt-oss-20b" ? "llama3-70b-8192" : model, // Fallback if oss-20b is not standard
        messages: [
          { role: "system", content: SYSTEM_EVALUATION_INSTRUCTIONS },
          { role: "user", content: promptContent }
        ],
        response_format: { type: "json_object" },
        temperature: 0.1
      });

      const rawJson = completion.choices[0]?.message?.content || "{}";
      const parsed = JSON.parse(rawJson);

      const usage = completion.usage || { prompt_tokens: 0, completion_tokens: 0, total_tokens: 0 };
      const durationMs = Date.now() - startTime;

      // Extract and sanitize grades
      const technicalCorrectness = Math.max(0, Math.min(100, Number(parsed.technicalCorrectness) ?? 0));
      const conceptCoverage = Math.max(0, Math.min(100, Number(parsed.conceptCoverage) ?? 0));
      const relevance = Math.max(0, Math.min(100, Number(parsed.relevance) ?? 0));
      const clarity = Math.max(0, Math.min(100, Number(parsed.clarity) ?? 0));
      const answerLengthScore = Math.max(0, Math.min(100, Number(parsed.answerLength) ?? 0));

      const finalScore = calculateWeightedScore({
        technicalCorrectness,
        conceptCoverage,
        relevance,
        clarity,
        answerLength: answerLengthScore
      });

      const passingScore = question.passingScore || 70;
      const passed = finalScore >= passingScore;

      const evalData = {
        attemptId,
        userId,
        assessmentSlug,
        questionId,
        answer: normalizedAnswer,
        wordCount,
        technicalCorrectness,
        conceptCoverage,
        relevance,
        clarity,
        answerLengthScore,
        finalScore,
        passed,
        conceptsCovered: Array.isArray(parsed.conceptsCovered) ? parsed.conceptsCovered.map(String) : [],
        missingConcepts: Array.isArray(parsed.missingConcepts) ? parsed.missingConcepts.map(String) : [],
        technicalErrors: Array.isArray(parsed.technicalErrors) ? parsed.technicalErrors.map(String) : [],
        feedback: String(parsed.feedback || "").substring(0, 500),
        evaluationStatus: "COMPLETED" as const,
        model,
        evaluationVersion: "v1",
        inputTokens: usage.prompt_tokens,
        outputTokens: usage.completion_tokens,
        totalTokens: usage.total_tokens,
        cachedTokens: (usage as any).prompt_time_tokens || 0,
        evaluatedAt: new Date(),
        evaluationDurationMs: durationMs,
        answerHash
      };

      await db.collection("written_evaluations").replaceOne(
        { attemptId, questionId },
        evalData,
        { upsert: true }
      );

      return evalData;

    } catch (err: any) {
      attemptCount++;
      lastError = err;
      console.error(`[GROQ] Attempt ${attemptCount} failed:`, err.message);
      rotateGroqKey(); // Rotate key on failure
      
      if (attemptCount < maxRetries) {
        await db.collection("written_evaluations").updateOne(
          { attemptId, questionId },
          { $set: { evaluationStatus: "RETRYING" } }
        );
        // Exponential backoff
        await new Promise((r) => setTimeout(r, attemptCount * 1500));
      }
    }
  }

  // If we reach here, it failed all retries
  const failData = {
    attemptId,
    userId,
    assessmentSlug,
    questionId,
    answer: normalizedAnswer,
    wordCount,
    technicalCorrectness: 0,
    conceptCoverage: 0,
    relevance: 0,
    clarity: 0,
    answerLengthScore: 0,
    finalScore: 0,
    passed: false,
    conceptsCovered: [],
    missingConcepts: [],
    technicalErrors: ["Internal Groq service error: Failed after multiple retries."],
    feedback: "Your answer evaluation is temporarily delayed due to API limit congestion.",
    evaluationStatus: "FAILED" as const,
    model,
    evaluationVersion: "v1",
    inputTokens: 0,
    outputTokens: 0,
    totalTokens: 0,
    evaluatedAt: new Date(),
    evaluationDurationMs: 0,
    answerHash
  };

  await db.collection("written_evaluations").replaceOne(
    { attemptId, questionId },
    failData,
    { upsert: true }
  );

  return failData;
}
