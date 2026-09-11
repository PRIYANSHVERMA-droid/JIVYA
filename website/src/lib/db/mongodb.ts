import { MongoClient, Db, GridFSBucket } from "mongodb";

const DEFAULT_URI = "mongodb://localhost:27017/jivya";
const DEFAULT_DB_NAME = "jivya";

const uri = process.env.MONGODB_URI || DEFAULT_URI;
const dbName = process.env.MONGODB_DB_NAME || DEFAULT_DB_NAME;

const options = {
  maxPoolSize: 10,
  serverSelectionTimeoutMS: 3000,
  connectTimeoutMS: 5000,
};

let client: MongoClient;
let clientPromise: Promise<MongoClient>;

declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

if (process.env.NODE_ENV === "development") {
  // In development mode, use a global variable so that the value
  // is preserved across module reloads caused by HMR.
  if (!global._mongoClientPromise) {
    client = new MongoClient(uri, options);
    global._mongoClientPromise = client.connect().catch((err) => {
      console.warn("[MongoDB] Failed to connect to MongoDB in development:", err.message);
      throw err;
    });
  }
  clientPromise = global._mongoClientPromise;
} else {
  // In production mode, it's best to not use a global variable.
  client = new MongoClient(uri, options);
  clientPromise = client.connect();
}

/**
 * Returns the connected MongoClient instance
 */
export async function getMongoClient(): Promise<MongoClient> {
  return await clientPromise;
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
