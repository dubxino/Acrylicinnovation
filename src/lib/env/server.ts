import "server-only";

import { z } from "zod";

const optionalIdentifier = z.preprocess(
  (value) => (value === "" ? undefined : value),
  z.string().trim().min(1).optional(),
);

const appwriteEndpoint = z.url().refine((value) => {
  const url = new URL(value);
  const isLocal =
    url.hostname === "localhost" || url.hostname === "127.0.0.1";
  return url.protocol === "https:" || (isLocal && url.protocol === "http:");
}, "Appwrite endpoint must use HTTPS outside local development.");

const appwriteEnvSchema = z.object({
  NEXT_PUBLIC_APPWRITE_ENDPOINT: appwriteEndpoint,
  NEXT_PUBLIC_APPWRITE_PROJECT_ID: z.string().trim().min(1),
  APPWRITE_API_KEY: z.string().trim().min(20),
  APPWRITE_DATABASE_ID: z.string().trim().min(1),
});

const serverEnvSchema = appwriteEnvSchema.extend({
  APPWRITE_ENQUIRIES_TABLE_ID: z.string().trim().min(1),
  APPWRITE_EMAIL_FUNCTION_ID: optionalIdentifier,
  ENQUIRY_IP_HASH_SALT: z.string().min(32),
});

export type AppwriteEnv = z.infer<typeof appwriteEnvSchema>;
export type ServerEnv = z.infer<typeof serverEnvSchema>;

let cachedAppwriteEnv: AppwriteEnv | undefined;
let cachedEnv: ServerEnv | undefined;

function getAppwriteEnvInput() {
  return {
    NEXT_PUBLIC_APPWRITE_ENDPOINT:
      process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT,
    NEXT_PUBLIC_APPWRITE_PROJECT_ID:
      process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID,
    APPWRITE_API_KEY: process.env.APPWRITE_API_KEY,
    APPWRITE_DATABASE_ID: process.env.APPWRITE_DATABASE_ID,
  };
}

export function getAppwriteEnv(): AppwriteEnv {
  if (cachedAppwriteEnv) {
    return cachedAppwriteEnv;
  }

  const result = appwriteEnvSchema.safeParse(getAppwriteEnvInput());

  if (!result.success) {
    throw new Error("Invalid Appwrite environment configuration");
  }

  cachedAppwriteEnv = result.data;
  return cachedAppwriteEnv;
}

export function getServerEnv(): ServerEnv {
  if (cachedEnv) {
    return cachedEnv;
  }

  const result = serverEnvSchema.safeParse({
    ...getAppwriteEnvInput(),
    APPWRITE_ENQUIRIES_TABLE_ID:
      process.env.APPWRITE_ENQUIRIES_TABLE_ID,
    APPWRITE_EMAIL_FUNCTION_ID:
      process.env.APPWRITE_EMAIL_FUNCTION_ID,
    ENQUIRY_IP_HASH_SALT: process.env.ENQUIRY_IP_HASH_SALT,
  });

  if (!result.success) {
    throw new Error("Invalid server environment configuration");
  }

  cachedEnv = result.data;
  return cachedEnv;
}
