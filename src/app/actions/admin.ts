"use server";

import { connectToDatabase } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { ObjectId } from "mongodb";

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
    recentLogs: JSON.parse(JSON.stringify(recentLogs))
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
  const assessments = await db.collection("assessments").find({}).toArray();
  return JSON.parse(JSON.stringify(assessments));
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

export async function getAdminQuestionsAction() {
  await checkAdminSession();
  const { db } = await connectToDatabase();
  const questions = await db.collection("questions").find({}).toArray();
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
