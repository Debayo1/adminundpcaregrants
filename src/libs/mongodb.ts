// lib/mongodb.ts
interface Global {
  _mongoClientPromise: Promise<MongoClient> | undefined;
}

declare var global: Global;
import { MongoClient } from "mongodb";

const MONGO_URI = process.env.MONGO_URI as string;
const options = {};

let client: MongoClient;
let clientPromise: Promise<MongoClient>;

if (process.env.NODE_ENV === "development") {
  // In development mode, use a global variable for the client
  if (!global._mongoClientPromise) {
    client = new MongoClient(MONGO_URI, options);
    global._mongoClientPromise = client.connect();
  }
  clientPromise = global._mongoClientPromise;
} else {
  // In production mode, create a new client each time
  client = new MongoClient(MONGO_URI, options);
  clientPromise = client.connect();
}

export default clientPromise;
