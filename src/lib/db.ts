import { MongoClient, Db } from "mongodb";
import { seedDatabase } from "./seed";

const uri = process.env.MONGODB_URI;
if (!uri) {
  throw new Error("Please define the MONGODB_URI environment variable inside .env.local");
}

// Singleton promise — shared across hot-reloads in dev, reused in prod
let clientPromise: Promise<MongoClient>;

interface GlobalWithMongo {
  _mongoClientPromise?: Promise<MongoClient>;
}

const g = global as typeof globalThis & GlobalWithMongo;

if (process.env.NODE_ENV === "development") {
  // In development, use a global variable so the value is preserved
  // across module reloads caused by HMR (Hot Module Replacement).
  if (!g._mongoClientPromise) {
    const c = new MongoClient(uri);
    g._mongoClientPromise = c.connect();
  }
  clientPromise = g._mongoClientPromise!;
} else {
  // In production, it's best to not use a global variable.
  const c = new MongoClient(uri);
  clientPromise = c.connect();
}

let _db: Db | null = null;
let _indexesCreated = false;
let _seeded = false;

async function ensureIndexes(db: Db) {
  if (_indexesCreated) return;
  _indexesCreated = true;
  try {
    // Critical indexes for performance and query correctness
    await Promise.all([
      db.collection("attempts").createIndex({ userId: 1 }),
      db.collection("attempts").createIndex({ assessmentSlug: 1 }),
      db.collection("attempts").createIndex({ userId: 1, assessmentSlug: 1 }),
      db.collection("attempts").createIndex({ submittedAt: 1 }),
      db.collection("attempts").createIndex({ startedAt: 1 }),
      db.collection("certificates").createIndex({ userId: 1 }),
      db.collection("certificates").createIndex({ certificateNumber: 1 }, { unique: true, sparse: true }),
      db.collection("certificates").createIndex({ attemptId: 1 }),
      db.collection("assessments").createIndex({ slug: 1 }, { unique: true }),
      db.collection("assessments").createIndex({ isActive: 1 }),
      db.collection("questions").createIndex({ assessmentSlug: 1 }),
      db.collection("questions").createIndex({ assessmentSlug: 1, type: 1, enabled: 1 }),
      db.collection("questions").createIndex({ id: 1, assessmentSlug: 1 }),
      db.collection("users").createIndex({ email: 1 }, { unique: true }),
      db.collection("users").createIndex({ "profile.xp": -1 }),
      db.collection("enrollments").createIndex({ userId: 1, assessmentSlug: 1 }, { unique: true, sparse: true }),
      db.collection("written_evaluations").createIndex({ attemptId: 1, questionId: 1 }),
      db.collection("written_evaluations").createIndex({ answerHash: 1 }),
      db.collection("written_evaluations").createIndex({ evaluatedAt: 1 }),
      db.collection("activity_logs").createIndex({ timestamp: -1 }),
      db.collection("activity_logs").createIndex({ eventName: 1 }),
      db.collection("notification_logs").createIndex({ timestamp: -1 }),
      db.collection("notification_logs").createIndex({ targetEmail: 1 }),
    ]);
  } catch (err) {
    // Non-fatal: indexes may already exist or permissions may differ
    console.warn("[DB] Index creation warning:", (err as Error).message);
  }
}

export async function connectToDatabase(): Promise<{ client: MongoClient; db: Db }> {
  const client = await clientPromise;

  if (!_db) {
    _db = client.db("yuktilabs");
    // Create indexes in the background (non-blocking after first connection)
    ensureIndexes(_db).catch(() => {});
  }

  // Seed once per process lifetime if the catalog is missing
  if (!_seeded) {
    _seeded = true;
    const hasNewCatalog = await _db.collection("assessments").findOne(
      { slug: "beginner-html-skills" },
      { projection: { _id: 1 } }
    );
    if (!hasNewCatalog) {
      await seedDatabase(_db);
    }
  }

  return { client, db: _db };
}
