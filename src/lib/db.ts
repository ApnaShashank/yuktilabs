import { MongoClient, Db } from "mongodb";
import { seedDatabase } from "./seed";

const uri = process.env.MONGODB_URI;
if (!uri) {
  throw new Error("Please define the MONGODB_URI environment variable inside .env.local");
}

let client: MongoClient;
let db: Db;

interface GlobalWithMongo {
  _mongoClientPromise?: Promise<MongoClient>;
}

const globalWithMongo = global as typeof globalThis & GlobalWithMongo;

export async function connectToDatabase(): Promise<{ client: MongoClient; db: Db }> {
  if (client && db) {
    return { client, db };
  }

  if (process.env.NODE_ENV === "development") {
    if (!globalWithMongo._mongoClientPromise) {
      client = new MongoClient(uri!);
      globalWithMongo._mongoClientPromise = client.connect();
    }
    client = await globalWithMongo._mongoClientPromise;
  } else {
    client = new MongoClient(uri!);
    await client.connect();
  }

  db = client.db("yuktilabs");
  
  // Seed if the new certificate catalog is not yet populated in the database
  const hasNewCatalog = await db.collection("assessments").findOne({ slug: "beginner-html-skills" });
  if (!hasNewCatalog) {
    await seedDatabase(db);
  }
  return { client, db };
}
