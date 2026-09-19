import { MongoClient, Db, GridFSBucket } from "mongodb";

const DEFAULT_DB_NAME = "jivya";

const uri = process.env.MONGODB_URI?.trim();
const dbName = process.env.MONGODB_DB_NAME || DEFAULT_DB_NAME;

const options = {
  maxPoolSize: 10,
  serverSelectionTimeoutMS: 3000,
  connectTimeoutMS: 5000,
};

let client: MongoClient | undefined;
let clientPromise: Promise<MongoClient> | undefined;

declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

function getClientPromise(): Promise<MongoClient> {
  if (!uri) {
    throw new Error("MONGODB_URI is required. Configure MongoDB Atlas before starting the website.");
  }

  if (process.env.NODE_ENV === "development") {
    if (!global._mongoClientPromise) {
      client = new MongoClient(uri, options);
      global._mongoClientPromise = client.connect();
    }
    return global._mongoClientPromise;
  }

  if (!clientPromise) {
    client = new MongoClient(uri, options);
    clientPromise = client.connect();
  }
  return clientPromise;
}

/**
 * Returns the connected MongoClient instance
 */
export async function getMongoClient(): Promise<MongoClient> {
  return await getClientPromise();
}

/**
 * Returns the MongoDB Database instance
 */
export async function getDatabase(customDbName?: string): Promise<Db> {
  const client = await getMongoClient();
  return client.db(customDbName || dbName);
}

/**
 * Returns a GridFSBucket instance for streaming images and documents
 */
export async function getGridFSBucket(bucketName: string = "medical_files"): Promise<GridFSBucket> {
  const db = await getDatabase();
  return new GridFSBucket(db, { bucketName });
}

/**
 * Checks if MongoDB is reachable with a quick ping
 */
export async function isMongoConnected(): Promise<boolean> {
  try {
    const db = await getDatabase();
    await db.command({ ping: 1 });
    return true;
  } catch {
    return false;
  }
}
