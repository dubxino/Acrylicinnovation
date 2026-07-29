import "server-only";

import { ExecutionMethod, ID } from "node-appwrite";
import { getAppwriteServerServices } from "@/lib/appwrite/server";
import { getServerEnv } from "@/lib/env/server";
import type { EnquiryRow, EnquiryRowData } from "@/types/enquiry";

export async function createEnquiryRow(data: EnquiryRowData) {
  const { tablesDB } = getAppwriteServerServices();
  const env = getServerEnv();

  return tablesDB.createRow<EnquiryRow>({
    databaseId: env.APPWRITE_DATABASE_ID,
    tableId: env.APPWRITE_ENQUIRIES_TABLE_ID,
    rowId: ID.unique(),
    data,
    permissions: [],
  });
}

export async function markEnquiryEmailFailed(rowId: string) {
  const { tablesDB } = getAppwriteServerServices();
  const env = getServerEnv();

  await tablesDB.updateRow<EnquiryRow>({
    databaseId: env.APPWRITE_DATABASE_ID,
    tableId: env.APPWRITE_ENQUIRIES_TABLE_ID,
    rowId,
    data: { emailStatus: "failed" },
  });
}

export async function queueEnquiryEmail(rowId: string) {
  const env = getServerEnv();

  if (!env.APPWRITE_EMAIL_FUNCTION_ID) {
    return false;
  }

  const { functions } = getAppwriteServerServices();
  await functions.createExecution({
    functionId: env.APPWRITE_EMAIL_FUNCTION_ID,
    body: JSON.stringify({ enquiryRowId: rowId }),
    async: true,
    method: ExecutionMethod.POST,
    headers: { "content-type": "application/json" },
  });

  return true;
}
