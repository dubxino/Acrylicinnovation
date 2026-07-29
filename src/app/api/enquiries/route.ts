import { createHash } from "node:crypto";
import { isIP } from "node:net";
import { NextResponse } from "next/server";
import {
  createEnquiryRow,
  markEnquiryEmailFailed,
  queueEnquiryEmail,
} from "@/lib/appwrite/enquiries";
import {
  logEnquiryEvent,
  logEnquiryFailure,
} from "@/lib/enquiry-logging";
import {
  createEnquiryFingerprint,
  getDuplicateReference,
  rememberEnquiryReference,
} from "@/lib/enquiry-deduplication";
import { getServerEnv } from "@/lib/env/server";
import { checkEnquiryRateLimit } from "@/lib/rate-limit";
import {
  enquirySchema,
  type EnquirySubmission,
} from "@/lib/validations/enquiry";
import type {
  EnquiryApiError,
  EnquiryApiErrorCode,
  EnquiryApiSuccess,
  EnquiryRowData,
} from "@/types/enquiry";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 16 * 1024;

function apiHeaders(headers?: HeadersInit) {
  const responseHeaders = new Headers(headers);
  responseHeaders.set("Cache-Control", "no-store, max-age=0");
  responseHeaders.set("Pragma", "no-cache");
  responseHeaders.set("X-Robots-Tag", "noindex, nofollow");
  return responseHeaders;
}

function apiError(
  code: EnquiryApiErrorCode,
  message: string,
  status: number,
  fieldErrors?: Record<string, string[]>,
  headers?: HeadersInit,
) {
  return NextResponse.json<EnquiryApiError>(
    { ok: false, code, message, ...(fieldErrors ? { fieldErrors } : {}) },
    { status, headers: apiHeaders(headers) },
  );
}

function getClientIp(request: Request) {
  const candidates = [
    request.headers.get("cf-connecting-ip"),
    request.headers.get("x-vercel-forwarded-for"),
    request.headers.get("x-forwarded-for"),
    request.headers.get("x-real-ip"),
  ];

  for (const candidate of candidates) {
    const firstValue = candidate?.split(",")[0]?.trim();
    if (firstValue && isIP(firstValue)) {
      return firstValue;
    }
  }

  return "unknown";
}

function hashClientIp(ip: string, salt: string) {
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex");
}

function isHoneypotFilled(payload: unknown) {
  if (!payload || typeof payload !== "object" || !("website" in payload)) {
    return false;
  }

  return (
    typeof payload.website === "string" && payload.website.trim().length > 0
  );
}

function isSameOriginRequest(request: Request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") {
    return false;
  }

  const origin = request.headers.get("origin");

  if (!origin) {
    return true;
  }

  try {
    return new URL(origin).origin === new URL(request.url).origin;
  } catch {
    return false;
  }
}

function formatFieldErrors(
  fieldErrors: Record<string, string[] | undefined>,
) {
  return Object.fromEntries(
    Object.entries(fieldErrors).filter(
      (entry): entry is [string, string[]] => Boolean(entry[1]?.length),
    ),
  );
}

function toEnquiryRowData(
  submission: EnquirySubmission,
  ipHash: string,
  userAgent: string,
): EnquiryRowData {
  return {
    name: submission.name,
    company: submission.company,
    email: submission.email,
    phone: submission.phone,
    service: submission.service,
    subject: "",
    projectLocation: submission.projectLocation,
    message: submission.message,
    sourcePage: submission.sourcePage,
    status: "new",
    emailStatus: "pending",
    ipHash,
    userAgent: userAgent.slice(0, 500),
    consent: submission.consent,
    createdAt: new Date().toISOString(),
  };
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  const mediaType = contentType.split(";", 1)[0]?.trim().toLowerCase();

  if (mediaType !== "application/json") {
    return apiError(
      "INVALID_CONTENT_TYPE",
      "Submit the enquiry as JSON.",
      415,
    );
  }

  if (!isSameOriginRequest(request)) {
    logEnquiryEvent("submission_rejected", { reason: "cross_origin" });
    return apiError(
      "INVALID_REQUEST",
      "The enquiry could not be submitted.",
      403,
    );
  }

  const declaredLength = Number(request.headers.get("content-length") ?? 0);

  if (declaredLength > MAX_BODY_BYTES) {
    return apiError(
      "PAYLOAD_TOO_LARGE",
      "The enquiry is too large to process.",
      413,
    );
  }

  let payload: unknown;

  try {
    const requestBody = await request.text();

    if (new TextEncoder().encode(requestBody).byteLength > MAX_BODY_BYTES) {
      return apiError(
        "PAYLOAD_TOO_LARGE",
        "The enquiry is too large to process.",
        413,
      );
    }

    payload = JSON.parse(requestBody);
  } catch {
    return apiError(
      "INVALID_REQUEST",
      "The enquiry could not be read.",
      400,
    );
  }

  if (isHoneypotFilled(payload)) {
    logEnquiryEvent("submission_rejected", { reason: "honeypot" });
    return apiError(
      "INVALID_REQUEST",
      "The enquiry could not be submitted.",
      400,
    );
  }

  let ipHash: string;

  try {
    const env = getServerEnv();
    ipHash = hashClientIp(
      getClientIp(request),
      env.ENQUIRY_IP_HASH_SALT,
    );
  } catch (error) {
    logEnquiryFailure("configuration_invalid", error);
    return apiError(
      "SERVICE_UNAVAILABLE",
      "The enquiry service is temporarily unavailable.",
      503,
    );
  }

  const rateLimit = checkEnquiryRateLimit(ipHash);

  if (!rateLimit.allowed) {
    logEnquiryEvent("submission_rejected", { reason: "rate_limit" });
    return apiError(
      "RATE_LIMITED",
      "Too many enquiries have been submitted. Please try again later.",
      429,
      undefined,
      { "Retry-After": String(rateLimit.retryAfterSeconds) },
    );
  }

  const validation = enquirySchema.safeParse(payload);

  if (!validation.success) {
    return apiError(
      "INVALID_REQUEST",
      "Check the highlighted fields and try again.",
      400,
      formatFieldErrors(validation.error.flatten().fieldErrors),
    );
  }

  const fingerprint = createEnquiryFingerprint(validation.data, ipHash);
  const duplicateReference = getDuplicateReference(fingerprint);

  if (duplicateReference) {
    logEnquiryEvent("duplicate_suppressed", {
      reference: duplicateReference,
    });
    return NextResponse.json<EnquiryApiSuccess>(
      { ok: true, reference: duplicateReference },
      { status: 200, headers: apiHeaders() },
    );
  }

  let enquiry;

  try {
    enquiry = await createEnquiryRow(
      toEnquiryRowData(
        validation.data,
        ipHash,
        request.headers.get("user-agent") ?? "",
      ),
    );
  } catch (error) {
    logEnquiryFailure("row_create_failed", error);
    return apiError(
      "SERVICE_UNAVAILABLE",
      "The enquiry could not be saved. Please try again later.",
      503,
    );
  }

  rememberEnquiryReference(fingerprint, enquiry.$id);

  let emailQueued = false;

  try {
    emailQueued = await queueEnquiryEmail(enquiry.$id);
  } catch (error) {
    logEnquiryFailure("email_queue_failed", error);

    try {
      await markEnquiryEmailFailed(enquiry.$id);
    } catch (updateError) {
      logEnquiryFailure("email_status_update_failed", updateError);
    }
  }

  logEnquiryEvent("submission_saved", {
    reference: enquiry.$id,
    emailQueued,
  });

  return NextResponse.json<EnquiryApiSuccess>(
    { ok: true, reference: enquiry.$id },
    { status: 201, headers: apiHeaders() },
  );
}
