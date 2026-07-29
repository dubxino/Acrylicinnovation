import { Client, TablesDB } from "node-appwrite";

function required(name) {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`${name} is required.`);
  }
  return value;
}

const databaseId = process.env.APPWRITE_DATABASE_ID?.trim() || "acrylic_innovations";
const tableId = process.env.APPWRITE_CMS_TABLE_ID?.trim() || "site_content";
const client = new Client()
  .setEndpoint(required("NEXT_PUBLIC_APPWRITE_ENDPOINT"))
  .setProject(required("NEXT_PUBLIC_APPWRITE_PROJECT_ID"))
  .setKey(required("APPWRITE_API_KEY"));
const tablesDB = new TablesDB(client);

function hasCode(error, code) {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === code
  );
}

async function ensureDatabase() {
  try {
    await tablesDB.get({ databaseId });
    console.log(`Database "${databaseId}" already exists.`);
  } catch (error) {
    if (!hasCode(error, 404)) {
      throw error;
    }

    await tablesDB.create({
      databaseId,
      name: "Acrylic Innovations",
      enabled: true,
    });
    console.log(`Created database "${databaseId}".`);
  }
}

async function ensureTable() {
  try {
    await tablesDB.getTable({ databaseId, tableId });
    console.log(`CMS table "${tableId}" already exists.`);
  } catch (error) {
    if (!hasCode(error, 404)) {
      throw error;
    }

    await tablesDB.createTable({
      databaseId,
      tableId,
      name: "Website Content",
      permissions: [],
      rowSecurity: false,
      enabled: true,
    });
    console.log(`Created CMS table "${tableId}".`);
  }
}

async function ensureColumn(key, create) {
  try {
    await tablesDB.getColumn({ databaseId, tableId, key });
    console.log(`Column "${key}" already exists.`);
  } catch (error) {
    if (!hasCode(error, 404)) {
      throw error;
    }

    await create();
    console.log(`Created column "${key}".`);
  }
}

async function waitForColumn(key) {
  for (let attempt = 0; attempt < 30; attempt += 1) {
    const column = await tablesDB.getColumn({ databaseId, tableId, key });

    if (column.status === "available") {
      console.log(`Column "${key}" is available.`);
      return;
    }

    if (column.status === "failed") {
      throw new Error(`Column "${key}" failed to provision.`);
    }

    await new Promise((resolve) => setTimeout(resolve, 1_000));
  }

  throw new Error(`Timed out waiting for column "${key}".`);
}

await ensureDatabase();
await ensureTable();
await ensureColumn("content", () =>
  tablesDB.createStringColumn({
    databaseId,
    tableId,
    key: "content",
    size: 500_000,
    required: true,
    encrypt: false,
  }),
);
await ensureColumn("schemaVersion", () =>
  tablesDB.createIntegerColumn({
    databaseId,
    tableId,
    key: "schemaVersion",
    required: true,
    min: 1,
    max: 100,
  }),
);
await ensureColumn("updatedBy", () =>
  tablesDB.createEmailColumn({
    databaseId,
    tableId,
    key: "updatedBy",
    required: true,
  }),
);

await Promise.all(
  ["content", "schemaVersion", "updatedBy"].map((key) => waitForColumn(key)),
);

console.log("CMS resources are ready.");
