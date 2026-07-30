import "server-only";

import type { Models } from "node-appwrite";
import { cache } from "react";
import { defaultSiteContent } from "@/content/default-site-content";
import { getAppwriteServerServices } from "@/lib/appwrite/server";
import {
  siteContentSchema,
  type SiteContent,
} from "@/lib/cms/schema";
import { getAppwriteEnv } from "@/lib/env/server";

const CMS_ROW_ID = "website";

type CmsContentRow = Models.Row & {
  content: string;
  schemaVersion: number;
  updatedBy: string;
};

function getCmsTableId() {
  return process.env.APPWRITE_CMS_TABLE_ID?.trim() || "site_content";
}

async function loadCmsContent(): Promise<SiteContent> {
  try {
    const env = getAppwriteEnv();
    const { tablesDB } = getAppwriteServerServices();
    const row = await tablesDB.getRow<CmsContentRow>({
      databaseId: env.APPWRITE_DATABASE_ID,
      tableId: getCmsTableId(),
      rowId: CMS_ROW_ID,
    });

    return siteContentSchema.parse(JSON.parse(row.content));
  } catch {
    return defaultSiteContent;
  }
}

export const getCmsContent = cache(loadCmsContent);

export async function saveCmsContent(
  value: unknown,
  updatedBy: string,
): Promise<SiteContent> {
  const content = siteContentSchema.parse(value);
  const serialized = JSON.stringify(content);

  if (serialized.length > 500_000) {
    throw new Error("Website content is too large to save.");
  }

  const env = getAppwriteEnv();
  const { tablesDB } = getAppwriteServerServices();

  await tablesDB.upsertRow<CmsContentRow>({
    databaseId: env.APPWRITE_DATABASE_ID,
    tableId: getCmsTableId(),
    rowId: CMS_ROW_ID,
    data: {
      content: serialized,
      schemaVersion: content.schemaVersion,
      updatedBy,
    },
    permissions: [],
  });

  return content;
}
