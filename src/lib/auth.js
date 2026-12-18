import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const client = new MongoClient(process.env.MONGO_URI);
const db = client.db("hireloop");

export const auth = betterAuth({
    emailAndPassword: {
    enabled: true,
  },
  user: {
    additionalFields: {
      role: { type: "string", required: false, defaultValue: "seeker", input: true },
      plan: { type: "string", required: false, defaultValue: "free", input: false },
      status: { type: "string", required: false, defaultValue: "active", input: false },
      headline: { type: "string", required: false, input: true },
      bio: { type: "string", required: false, input: true },
      skills: { type: "string", required: false, input: true },
      resumeUrl: { type: "string", required: false, input: true },
    },
  },
  database: mongodbAdapter(db, {
    client,
  }),
});