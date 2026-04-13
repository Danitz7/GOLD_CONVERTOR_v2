import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";
import { headers } from "next/headers";

const client = new MongoClient(process.env.MONGODB_URI!);
const db = client.db();

export const auth = betterAuth({
  database: mongodbAdapter(db),
  baseURL: "http://localhost:3000/",

  emailAndPassword: { enabled: true },
});

export async function getsession() {
  const requestheaders = await headers();
  return await auth.api.getSession({
    headers: requestheaders,
  });
}
