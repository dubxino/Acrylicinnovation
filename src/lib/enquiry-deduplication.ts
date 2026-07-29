import "server-only";

import { createHash } from "node:crypto";
import type { EnquirySubmission } from "@/lib/validations/enquiry";

type DuplicateEntry = {
  expiresAt: number;
  reference: string;
};

type DuplicateStore = Map<string, DuplicateEntry>;

const DUPLICATE_WINDOW_MS = 2 * 60 * 1000;
const MAX_ENTRIES = 5_000;

const globalForDeduplication = globalThis as typeof globalThis & {
  enquiryDuplicateStore?: DuplicateStore;
};

const store =
  globalForDeduplication.enquiryDuplicateStore ??
  new Map<string, DuplicateEntry>();

globalForDeduplication.enquiryDuplicateStore = store;

export function createEnquiryFingerprint(
  submission: EnquirySubmission,
  ipHash: string,
) {
  return createHash("sha256")
    .update(
      [
        ipHash,
        submission.name,
        submission.email,
        submission.phone,
        submission.service,
        submission.projectLocation,
        submission.message,
      ].join("\u001f"),
    )
    .digest("hex");
}

export function getDuplicateReference(fingerprint: string) {
  const now = Date.now();
  const entry = store.get(fingerprint);

  if (!entry) {
    return null;
  }

  if (entry.expiresAt <= now) {
    store.delete(fingerprint);
    return null;
  }

  return entry.reference;
}

export function rememberEnquiryReference(
  fingerprint: string,
  reference: string,
) {
  const now = Date.now();

  for (const [key, entry] of store) {
    if (entry.expiresAt <= now) {
      store.delete(key);
    }
  }

  while (store.size >= MAX_ENTRIES) {
    const oldestKey = store.keys().next().value;
    if (typeof oldestKey !== "string") {
      break;
    }
    store.delete(oldestKey);
  }

  store.set(fingerprint, {
    expiresAt: now + DUPLICATE_WINDOW_MS,
    reference,
  });
}
