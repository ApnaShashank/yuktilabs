export interface WrittenEvaluation {
  _id?: string;
  attemptId: string;
  userId: string;
  assessmentSlug: string;
  questionId: string;
  answer: string;
  wordCount: number;
  technicalCorrectness: number;
  conceptCoverage: number;
  relevance: number;
  clarity: number;
  answerLengthScore: number;
  finalScore: number;
  passed: boolean;
  conceptsCovered: string[];
  missingConcepts: string[];
  technicalErrors: string[];
  feedback: string;
  evaluationStatus: "PENDING" | "PROCESSING" | "COMPLETED" | "FAILED" | "RETRYING";
  model: string;
  evaluationVersion: string;
  inputTokens: number;
  outputTokens: number;
  totalTokens: number;
  cachedTokens?: number;
  evaluatedAt: Date;
  evaluationDurationMs: number;
  answerHash: string;
  reEvaluatedBy?: string;
  reEvaluationReason?: string;
}

export interface ModelPricing {
  model: string;
  inputPricePerMillion: number;
  outputPricePerMillion: number;
  cachedInputPricePerMillion?: number;
}
