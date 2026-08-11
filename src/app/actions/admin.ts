"use server";

import { connectToDatabase } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { ObjectId } from "mongodb";
import { calculateReadiness } from "./assessment";

// Security verification helper
async function checkAdminSession() {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    throw new Error("Unauthorized Access — Admin Credentials Required");
  }
  return session;
}

// ─── ADMIN DASHBOARD STATISTICS ──────────────────────────────────────────────

export async function getAdminStatsAction() {
  await checkAdminSession();
  const { db } = await connectToDatabase();

  const totalUsers = await db.collection("users").countDocuments();
  const totalCerts = await db.collection("certificates").countDocuments();
  const totalAttempts = await db.collection("attempts").countDocuments();
  const passedAttempts = await db.collection("attempts").countDocuments({ passed: true });
  const failedAttempts = totalAttempts - passedAttempts;

  const passRate = totalAttempts > 0 ? Math.round((passedAttempts / totalAttempts) * 100) : 0;
  const failRate = totalAttempts > 0 ? 100 - passRate : 0;

  // Average score
  const scoreStats = await db.collection("attempts").aggregate([
    { $group: { _id: null, avgScore: { $avg: "$score" } } }
  ]).toArray();
  const avgScore = scoreStats.length > 0 ? Math.round(scoreStats[0].avgScore) : 0;

  // Popular categories clicked
  const popularCats = await db.collection("activity_logs").aggregate([
    { $match: { eventName: "Category Clicked" } },
    { $group: { _id: "$metadata.category", count: { $sum: 1 } } },
    { $sort: { count: -1 } },
    { $limit: 5 }
  ]).toArray();

  // Popular searches
  const popularSearches = await db.collection("activity_logs").aggregate([
    { $match: { eventName: "Search Queries" } },
    { $group: { _id: "$metadata.query", count: { $sum: 1 } } },
    { $sort: { count: -1 } },
    { $limit: 8 }
  ]).toArray();

  // Recent activity logs
  const recentLogs = await db.collection("activity_logs")
    .find({})
    .sort({ timestamp: -1 })
    .limit(10)
    .toArray();

  // Dynamic certificate statistics — parallel to avoid N+1 serial loop
  const assessments = await db.collection("assessments").find({ isActive: { $ne: false } }).toArray();
  const totalCertsCount = assessments.length;
  const publishedCertsCount = assessments.filter(a => a.published || a.isPublished).length;

  const readinessResults = await Promise.all(
    assessments.map(assess => calculateReadiness(db, assess))
  );
  let readyCount = 0;
  let incompleteCount = 0;
  let lockedCount = 0;
  for (const r of readinessResults) {
    if (r.readinessStatus === "READY") readyCount++;
    else if (r.readinessStatus === "INCOMPLETE") incompleteCount++;
    else lockedCount++;
  }

  const totalMcqQuestions = await db.collection("questions").countDocuments({ enabled: { $ne: false }, type: { $ne: "written" } });
  const totalWrittenQuestions = await db.collection("questions").countDocuments({ enabled: { $ne: false }, type: "written" });

  // AI Evaluation Stats Aggregation
  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);
  const monthStart = new Date();
  monthStart.setDate(1);
  monthStart.setHours(0, 0, 0, 0);

  const aiToday = await db.collection("written_evaluations").countDocuments({
    evaluatedAt: { $gte: todayStart },
    evaluationStatus: "COMPLETED",
    model: { $ne: "system-local-validator" }
  });

  const aiMonth = await db.collection("written_evaluations").countDocuments({
    evaluatedAt: { $gte: monthStart },
    evaluationStatus: "COMPLETED",
    model: { $ne: "system-local-validator" }
  });

  const successfulEvals = await db.collection("written_evaluations").countDocuments({
    evaluationStatus: "COMPLETED",
    model: { $ne: "system-local-validator" }
  });

  const failedEvals = await db.collection("written_evaluations").countDocuments({
    evaluationStatus: "FAILED"
  });

  const retryingEvals = await db.collection("written_evaluations").countDocuments({
    evaluationStatus: "RETRYING"
  });

  const tokenStats = await db.collection("written_evaluations").aggregate([
    {
      $group: {
        _id: null,
        totalInput: { $sum: "$inputTokens" },
        totalOutput: { $sum: "$outputTokens" },
        totalTokens: { $sum: "$totalTokens" },
        totalCached: { $sum: { $ifNull: ["$cachedTokens", 0] } },
        avgDuration: { $avg: "$evaluationDurationMs" },
        avgScore: { $avg: "$finalScore" }
      }
    }
  ]).toArray();

  const inputTokens = tokenStats[0]?.totalInput || 0;
  const outputTokens = tokenStats[0]?.totalOutput || 0;
  const totalTokens = tokenStats[0]?.totalTokens || 0;
  const cachedTokens = tokenStats[0]?.totalCached || 0;
  const avgEvaluationTime = tokenStats[0]?.avgDuration ? Math.round(tokenStats[0].avgDuration) : 0;
  const avgWrittenScore = tokenStats[0]?.avgScore ? Math.round(tokenStats[0].avgScore) : 0;

  const allEvals = await db.collection("written_evaluations")
    .find({ model: { $ne: "system-local-validator" } })
    .project({ model: 1, inputTokens: 1, outputTokens: 1, cachedTokens: 1 })
    .toArray();

  let estimatedCost = 0;
  const { MODEL_PRICING } = require("@/lib/ai/evaluator");
  allEvals.forEach((ev: any) => {
    const pricing = MODEL_PRICING[ev.model] || MODEL_PRICING["default"];
    const inputPrice = pricing.inputPricePerMillion;
    const outputPrice = pricing.outputPricePerMillion;
    const cachedPrice = pricing.cachedInputPricePerMillion || 0;

    const cached = ev.cachedTokens || 0;
    const regularInput = Math.max(0, ev.inputTokens - cached);

    const cost = (regularInput * inputPrice + cached * cachedPrice + ev.outputTokens * outputPrice) / 1000000;
    estimatedCost += cost;
  });

  return {
    totalUsers,
    totalCerts,
    totalAttempts,
    passedAttempts,
    failedAttempts,
    passRate,
    failRate,
    avgScore,
    avgCompletionTime: "22 Mins", // mocked average
    popularCats: JSON.parse(JSON.stringify(popularCats)),
    popularSearches: JSON.parse(JSON.stringify(popularSearches)),
    recentLogs: JSON.parse(JSON.stringify(recentLogs)),
    totalCertsCount,
    publishedCertsCount,
    readyCount,
    incompleteCount,
    lockedCount,
    totalMcqQuestions,
    totalWrittenQuestions,
    aiStats: {
      aiToday,
      aiMonth,
      successfulEvals,
      failedEvals,
      retryCount: retryingEvals,
      inputTokens,
      outputTokens,
      totalTokens,
      cachedTokens,
      estimatedCost: parseFloat(estimatedCost.toFixed(5)),
      avgEvaluationTime,
      avgWrittenScore
    }
  };
}

// ─── USERS MANAGEMENT ────────────────────────────────────────────────────────

export async function getAdminUsersAction() {
  await checkAdminSession();
  const { db } = await connectToDatabase();
  const users = await db.collection("users").find({}).sort({ createdAt: -1 }).toArray();
  return JSON.parse(JSON.stringify(users));
}

export async function updateUserRoleAction(userId: string, newRole: string) {
  await checkAdminSession();
  const { db } = await connectToDatabase();
  await db.collection("users").updateOne(
    { _id: new ObjectId(userId) },
    { $set: { role: newRole } }
  );
  return { success: true };
}

// ─── ASSESSMENT & CERTIFICATE SETTINGS ───────────────────────────────────────

export async function getAdminAssessmentsAction() {
  await checkAdminSession();
  const { db } = await connectToDatabase();
  const assessments = await db.collection("assessments").find({ isActive: { $ne: false } }).toArray();
  const serialized = JSON.parse(JSON.stringify(assessments));
  for (const assess of serialized) {
    const readiness = await calculateReadiness(db, assess);
    Object.assign(assess, readiness);
  }
  return serialized;
}

export async function saveAssessmentAction(data: any) {
  await checkAdminSession();
  const { db } = await connectToDatabase();
  const { _id, slug, ...updateFields } = data;

  updateFields.updatedAt = new Date();

  if (_id) {
    await db.collection("assessments").updateOne(
      { _id: new ObjectId(_id) },
      { $set: updateFields }
    );
  } else {
    updateFields.slug = slug || data.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    updateFields.createdAt = new Date();
    await db.collection("assessments").insertOne(updateFields);
  }
  return { success: true };
}

export async function deleteAssessmentAction(id: string) {
  await checkAdminSession();
  const { db } = await connectToDatabase();
  await db.collection("assessments").deleteOne({ _id: new ObjectId(id) });
  return { success: true };
}

// ─── QUESTION BANK CRUD ──────────────────────────────────────────────────────

/**
 * Returns MCQ + Written counts per assessmentSlug for the Question Bank overview.
 * Does NOT load full question documents — keeps admin initial load fast.
 */
export async function getAdminQuestionSummariesAction(): Promise<Record<string, { mcq: number; written: number }>> {
  await checkAdminSession();
  const { db } = await connectToDatabase();
  const pipeline = [
    { $match: {} },
    {
      $group: {
        _id: { slug: "$assessmentSlug", type: "$type" },
        count: { $sum: 1 }
      }
    }
  ];
  const rows = await db.collection("questions").aggregate(pipeline).toArray();
  const result: Record<string, { mcq: number; written: number }> = {};
  for (const row of rows) {
    const slug: string = row._id.slug;
    if (!result[slug]) result[slug] = { mcq: 0, written: 0 };
    if (row._id.type === "written") result[slug].written += row.count;
    else result[slug].mcq += row.count;
  }
  return result;
}

/**
 * Lazy-loads all questions for a SINGLE assessment certificate.
 * Called when admin opens "Manage Questions" for a specific certificate.
 */
export async function getAdminQuestionsAction(assessmentSlug?: string) {
  await checkAdminSession();
  const { db } = await connectToDatabase();
  const filter = assessmentSlug ? { assessmentSlug } : {};
  const questions = await db.collection("questions").find(filter).toArray();
  return JSON.parse(JSON.stringify(questions));
}

export async function saveQuestionAction(data: any) {
  await checkAdminSession();
  const { db } = await connectToDatabase();
  const { _id, ...updateFields } = data;

  if (_id) {
    await db.collection("questions").updateOne(
      { _id: new ObjectId(_id) },
      { $set: updateFields }
    );
  } else {
    updateFields.id = `q_${Math.random().toString(36).substring(2, 9)}`;
    await db.collection("questions").insertOne(updateFields);
  }
  return { success: true };
}

export async function deleteQuestionAction(id: string) {
  await checkAdminSession();
  const { db } = await connectToDatabase();
  await db.collection("questions").deleteOne({ _id: new ObjectId(id) });
  return { success: true };
}

export async function duplicateQuestionAction(id: string) {
  await checkAdminSession();
  const { db } = await connectToDatabase();
  const question = await db.collection("questions").findOne({ _id: new ObjectId(id) });
  if (question) {
    const { _id, ...duplicateData } = question;
    duplicateData.id = `q_${Math.random().toString(36).substring(2, 9)}`;
    duplicateData.prompt = `${duplicateData.prompt} (Copy)`;
    await db.collection("questions").insertOne(duplicateData);
  }
  return { success: true };
}

// ─── CATEGORIES CRUD ─────────────────────────────────────────────────────────

export async function getAdminCategoriesAction() {
  await checkAdminSession();
  const { db } = await connectToDatabase();
  const categories = await db.collection("categories").find({}).toArray();
  return JSON.parse(JSON.stringify(categories));
}

export async function saveCategoryAction(data: any) {
  await checkAdminSession();
  const { db } = await connectToDatabase();
  const { _id, ...updateFields } = data;

  if (_id) {
    await db.collection("categories").updateOne(
      { _id: new ObjectId(_id) },
      { $set: updateFields }
    );
  } else {
    await db.collection("categories").insertOne(updateFields);
  }
  return { success: true };
}

export async function deleteCategoryAction(id: string) {
  await checkAdminSession();
  const { db } = await connectToDatabase();
  await db.collection("categories").deleteOne({ _id: new ObjectId(id) });
  return { success: true };
}

// ─── BROADCAST SYSTEM NOTIFICATIONS ─────────────────────────────────────────

export async function sendBroadcastNotificationAction(title: string, message: string, targetEmail: string = "") {
  await checkAdminSession();
  const { db } = await connectToDatabase();

  const newNotification = {
    title,
    message,
    targetEmail: targetEmail.trim() || "all",
    read: false,
    timestamp: new Date()
  };

  await db.collection("notification_logs").insertOne(newNotification);
  return { success: true };
}

export async function getNotificationsAction() {
  const session = await getSession();
  if (!session) return [];

  const { db } = await connectToDatabase();
  // Fetch broadcasts (targetEmail === "all") plus user-specific alerts
  const notifications = await db.collection("notification_logs")
    .find({ $or: [{ targetEmail: "all" }, { targetEmail: session.email }] })
    .sort({ timestamp: -1 })
    .toArray();

  return JSON.parse(JSON.stringify(notifications));
}

export async function markNotificationAsReadAction(id: string) {
  const { db } = await connectToDatabase();
  await db.collection("notification_logs").updateOne(
    { _id: new ObjectId(id) },
    { $set: { read: true } }
  );
  return { success: true };
}

export async function globalSearchAction(query: string) {
  const session = await getSession();
  const { db } = await connectToDatabase();
  const q = query.trim();
  if (!q) return { assessments: [], certificates: [], categories: [], leaderboard: [], users: [] };

  // Log search queries metrics
  await db.collection("activity_logs").insertOne({
    userId: session?.userId || null,
    email: session?.email || null,
    eventName: "Search Queries",
    metadata: { query: q },
    timestamp: new Date()
  });

  const regex = new RegExp(q, "i");
  const isSearchAdmin = session?.role === "admin";
  const assessFilter = isSearchAdmin ? {} : { published: true };

  const [assessments, certificates, categories, leaderboard, usersList] = await Promise.all([
    db.collection("assessments").find({ ...assessFilter, $or: [{ title: regex }, { description: regex }, { category: regex }] }).limit(10).toArray(),
    db.collection("certificates").find({ $or: [{ candidateName: regex }, { assessmentTitle: regex }, { certificateNumber: regex }] }).limit(10).toArray(),
    db.collection("categories").find({ $or: [{ name: regex }, { desc: regex }] }).limit(10).toArray(),
    db.collection("users").find({ name: regex }).sort({ "profile.xp": -1 }).limit(10).toArray(),
    isSearchAdmin ? db.collection("users").find({ $or: [{ name: regex }, { email: regex }] }).limit(10).toArray() : Promise.resolve([])
  ]);

  return {
    assessments: JSON.parse(JSON.stringify(assessments)),
    certificates: JSON.parse(JSON.stringify(certificates)),
    categories: JSON.parse(JSON.stringify(categories)),
    leaderboard: JSON.parse(JSON.stringify(leaderboard)),
    users: JSON.parse(JSON.stringify(usersList)),
    isAdmin: isSearchAdmin
  };
}
