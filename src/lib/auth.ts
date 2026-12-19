import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const mongoUri = process.env.MONGODB_URI;
if (!mongoUri) {
  throw new Error(
    "MONGODB_URI is missing. Set it in your environment (for example, Vercel Project Settings).",
  );
}

const mongoDbName = process.env.MONGODB_DB || "studiospace";

type MongoGlobal = typeof globalThis & {
  _mongoClient?: MongoClient;
  _mongoClientPromise?: Promise<MongoClient>;
};

const globalForMongo = globalThis as MongoGlobal;

// Reuse the same MongoClient connection across HMR (dev) and warm serverless invocations.
const client =
  globalForMongo._mongoClient ??
  new MongoClient(mongoUri, {
    maxIdleTimeMS: 30000,
    serverSelectionTimeoutMS: 10000,
  });

const mongoClientPromise =
  globalForMongo._mongoClientPromise ??
  client.connect().catch((error) => {
    // Allow retry on the next invocation if the initial connect fails.
    if (globalForMongo._mongoClientPromise === mongoClientPromise) {
      globalForMongo._mongoClientPromise = undefined;
    }
    throw error;
  });

globalForMongo._mongoClient = client;
globalForMongo._mongoClientPromise = mongoClientPromise;

const db = client.db(mongoDbName);

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
  database: mongodbAdapter(db, {
    client,
  }),

  emailAndPassword: {
    enabled: true,
  },

  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    },
  },
});
