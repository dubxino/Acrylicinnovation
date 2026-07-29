import { Client, TablesDB } from "node-appwrite";
import { Resend } from "resend";
import {
  buildCustomerEmail,
  buildInternalEmail,
} from "./templates.js";
import type {
  EnquiryRow,
  FunctionContext,
} from "./types.js";
import { safeErrorType } from "./utils.js";

type FunctionConfig = {
  endpoint: string;
  projectId: string;
  apiKey: string;
  databaseId: string;
  tableId: string;
  resendApiKey: string;
  fromEmail: string;
  toEmail: string;
};

function required(value: string | undefined, key: string) {
  if (!value?.trim()) {
    throw new Error(`Missing ${key}`);
  }

  return value.trim();
}

function requiredUrl(value: string | undefined, key: string) {
  const result = required(value, key);
  const url = new URL(result);
  const isLocal =
    url.hostname === "localhost" || url.hostname === "127.0.0.1";

  if (
    url.protocol !== "https:" &&
    !(isLocal && url.protocol === "http:")
  ) {
    throw new Error(`Invalid ${key}`);
  }

  return result;
}

function requiredEmail(value: string | undefined, key: string) {
  const result = required(value, key);

  if (!isEmail(result)) {
    throw new Error(`Invalid ${key}`);
  }

  return result;
}

function getConfig(req: FunctionContext["req"]): FunctionConfig {
  return {
    endpoint: requiredUrl(
      process.env.APPWRITE_FUNCTION_API_ENDPOINT ??
        process.env.FUNCTION_APPWRITE_ENDPOINT,
      "function API endpoint",
    ),
    projectId: required(
      process.env.APPWRITE_FUNCTION_PROJECT_ID ??
        process.env.FUNCTION_APPWRITE_PROJECT_ID,
      "function project ID",
    ),
    apiKey: required(
      req.headers["x-appwrite-key"] ??
        process.env.FUNCTION_APPWRITE_API_KEY,
      "function API key",
    ),
    databaseId: required(
      process.env.ENQUIRY_DATABASE_ID,
      "ENQUIRY_DATABASE_ID",
    ),
    tableId: required(
      process.env.ENQUIRY_TABLE_ID,
      "ENQUIRY_TABLE_ID",
    ),
    resendApiKey: required(process.env.RESEND_API_KEY, "RESEND_API_KEY"),
    fromEmail: requiredEmail(
      process.env.ENQUIRY_FROM_EMAIL,
      "ENQUIRY_FROM_EMAIL",
    ),
    toEmail: requiredEmail(
      process.env.ENQUIRY_TO_EMAIL,
      "ENQUIRY_TO_EMAIL",
    ),
  };
}

function getEnquiryRowId(body: unknown) {
  if (!body || typeof body !== "object" || !("enquiryRowId" in body)) {
    return null;
  }

  const value = body.enquiryRowId;
  return typeof value === "string" &&
    /^[A-Za-z0-9._-]{1,36}$/.test(value)
    ? value
    : null;
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

async function updateEmailStatus(
  tablesDB: TablesDB,
  config: FunctionConfig,
  rowId: string,
  emailStatus: "sent" | "failed",
) {
  await tablesDB.updateRow<EnquiryRow>({
    databaseId: config.databaseId,
    tableId: config.tableId,
    rowId,
    data: { emailStatus },
  });
}

export default async function sendEnquiryEmail({
  req,
  res,
  log,
  error,
}: FunctionContext) {
  if (req.method !== "POST") {
    return res.json(
      { ok: false, code: "METHOD_NOT_ALLOWED" },
      405,
      { allow: "POST" },
    );
  }

  const enquiryRowId = getEnquiryRowId(req.bodyJson);

  if (!enquiryRowId) {
    return res.json({ ok: false, code: "INVALID_INPUT" }, 400);
  }

  let config: FunctionConfig;

  try {
    config = getConfig(req);
  } catch (configurationError) {
    error(
      JSON.stringify({
        event: "configuration_invalid",
        errorType: safeErrorType(configurationError),
      }),
    );
    return res.json({ ok: false, code: "CONFIGURATION_ERROR" }, 500);
  }

  const client = new Client()
    .setEndpoint(config.endpoint)
    .setProject(config.projectId)
    .setKey(config.apiKey);
  const tablesDB = new TablesDB(client);

  let enquiry: EnquiryRow;

  try {
    enquiry = await tablesDB.getRow<EnquiryRow>({
      databaseId: config.databaseId,
      tableId: config.tableId,
      rowId: enquiryRowId,
    });
  } catch (readError) {
    error(
      JSON.stringify({
        event: "enquiry_read_failed",
        reference: enquiryRowId,
        errorType: safeErrorType(readError),
      }),
    );
    return res.json({ ok: false, code: "ENQUIRY_NOT_FOUND" }, 404);
  }

  if (enquiry.emailStatus === "sent") {
    log(
      JSON.stringify({
        event: "email_already_sent",
        reference: enquiry.$id,
      }),
    );
    return res.json({ ok: true, status: "already_sent" }, 200);
  }

  if (!isEmail(enquiry.email)) {
    error(
      JSON.stringify({
        event: "invalid_customer_email",
        reference: enquiry.$id,
      }),
    );

    try {
      await updateEmailStatus(
        tablesDB,
        config,
        enquiry.$id,
        "failed",
      );
    } catch (statusError) {
      error(
        JSON.stringify({
          event: "email_status_update_failed",
          reference: enquiry.$id,
          errorType: safeErrorType(statusError),
        }),
      );
    }

    return res.json({ ok: false, code: "INVALID_ENQUIRY_EMAIL" }, 422);
  }

  const resend = new Resend(config.resendApiKey);
  const internalEmail = buildInternalEmail(enquiry);
  const customerEmail = buildCustomerEmail(enquiry);

  try {
    const internalResult = await resend.emails.send(
      {
        from: config.fromEmail,
        to: config.toEmail,
        replyTo: enquiry.email,
        subject: internalEmail.subject,
        html: internalEmail.html,
        text: internalEmail.text,
      },
      { idempotencyKey: `${enquiry.$id}-internal-v1` },
    );

    if (internalResult.error) {
      throw new Error("InternalEmailSendError");
    }

    const customerResult = await resend.emails.send(
      {
        from: config.fromEmail,
        to: enquiry.email,
        subject: customerEmail.subject,
        html: customerEmail.html,
        text: customerEmail.text,
      },
      { idempotencyKey: `${enquiry.$id}-customer-v1` },
    );

    if (customerResult.error) {
      throw new Error("CustomerEmailSendError");
    }

    await updateEmailStatus(tablesDB, config, enquiry.$id, "sent");
    log(
      JSON.stringify({
        event: "enquiry_emails_sent",
        reference: enquiry.$id,
      }),
    );

    return res.json({ ok: true, status: "sent" }, 200);
  } catch (sendError) {
    error(
      JSON.stringify({
        event: "enquiry_email_failed",
        reference: enquiry.$id,
        errorType: safeErrorType(sendError),
      }),
    );

    try {
      await updateEmailStatus(
        tablesDB,
        config,
        enquiry.$id,
        "failed",
      );
    } catch (statusError) {
      error(
        JSON.stringify({
          event: "email_status_update_failed",
          reference: enquiry.$id,
          errorType: safeErrorType(statusError),
        }),
      );
    }

    return res.json({ ok: false, code: "EMAIL_SEND_FAILED" }, 500);
  }
}
