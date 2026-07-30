import "server-only";

import { Client, Functions, TablesDB } from "node-appwrite";
import { getAppwriteEnv } from "@/lib/env/server";

type AppwriteServerServices = {
  tablesDB: TablesDB;
  functions: Functions;
};

let cachedServices: AppwriteServerServices | undefined;

export function getAppwriteServerServices(): AppwriteServerServices {
  if (cachedServices) {
    return cachedServices;
  }

  const env = getAppwriteEnv();
  const client = new Client()
    .setEndpoint(env.NEXT_PUBLIC_APPWRITE_ENDPOINT)
    .setProject(env.NEXT_PUBLIC_APPWRITE_PROJECT_ID)
    .setKey(env.APPWRITE_API_KEY);

  cachedServices = {
    tablesDB: new TablesDB(client),
    functions: new Functions(client),
  };

  return cachedServices;
}
