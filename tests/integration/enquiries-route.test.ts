// @vitest-environment node

import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  checkRateLimit: vi.fn(),
  createFingerprint: vi.fn(),
  createRow: vi.fn(),
  getDuplicate: vi.fn(),
  logEvent: vi.fn(),
  logFailure: vi.fn(),
  markEmailFailed: vi.fn(),
  queueEmail: vi.fn(),
  rememberReference: vi.fn(),
}));

vi.mock("@/lib/appwrite/enquiries", () => ({
  createEnquiryRow: mocks.createRow,
  markEnquiryEmailFailed: mocks.markEmailFailed,
  queueEnquiryEmail: mocks.queueEmail,
}));

vi.mock("@/lib/enquiry-deduplication", () => ({
  createEnquiryFingerprint: mocks.createFingerprint,
  getDuplicateReference: mocks.getDuplicate,
  rememberEnquiryReference: mocks.rememberReference,
}));

vi.mock("@/lib/enquiry-logging", () => ({
  logEnquiryEvent: mocks.logEvent,
  logEnquiryFailure: mocks.logFailure,
}));

vi.mock("@/lib/env/server", () => ({
  getServerEnv: () => ({
    ENQUIRY_IP_HASH_SALT: "test-salt-that-is-never-used-outside-tests",
  }),
}));

vi.mock("@/lib/rate-limit", () => ({
  checkEnquiryRateLimit: mocks.checkRateLimit,
}));

import { POST } from "@/app/api/enquiries/route";

const validPayload = {
  name: "Aman Shah",
  company: "Example LLC",
  email: "aman@example.com",
  phone: "+971 50 123 4567",
  service: "signage-solutions",
  projectLocation: "Dubai",
  message: "We need a custom acrylic reception sign.",
  sourcePage: "/contact",
  consent: true,
  website: "",
};

function createRequest(
  payload: unknown = validPayload,
  headers: Record<string, string> = {},
) {
  return new Request("https://www.acrylicinnovations.com/api/enquiries", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      origin: "https://www.acrylicinnovations.com",
      "user-agent": "Vitest",
      "x-forwarded-for": "203.0.113.42",
      ...headers,
    },
    body: typeof payload === "string" ? payload : JSON.stringify(payload),
  });
}

describe("POST /api/enquiries", () => {
  beforeEach(() => {
    mocks.checkRateLimit.mockReturnValue({
      allowed: true,
      remaining: 4,
      retryAfterSeconds: 0,
    });
    mocks.createFingerprint.mockReturnValue("fingerprint");
    mocks.getDuplicate.mockReturnValue(null);
    mocks.createRow.mockResolvedValue({ $id: "ENQ-123" });
    mocks.queueEmail.mockResolvedValue(true);
    mocks.markEmailFailed.mockResolvedValue(undefined);
  });

  it("saves a valid enquiry and queues the mocked email function", async () => {
    const response = await POST(createRequest());
    const body = await response.json();

    expect(response.status).toBe(201);
    expect(body).toEqual({ ok: true, reference: "ENQ-123" });
    expect(response.headers.get("cache-control")).toContain("no-store");
    expect(mocks.createRow).toHaveBeenCalledWith(
      expect.objectContaining({
        name: "Aman Shah",
        email: "aman@example.com",
        emailStatus: "pending",
        status: "new",
      }),
    );
    expect(mocks.rememberReference).toHaveBeenCalledWith(
      "fingerprint",
      "ENQ-123",
    );
    expect(mocks.queueEmail).toHaveBeenCalledWith("ENQ-123");
  });

  it.each([
    ["missing required fields", { ...validPayload, name: "" }],
    ["an invalid email", { ...validPayload, email: "invalid" }],
  ])("returns field errors for %s", async (_label, payload) => {
    const response = await POST(createRequest(payload));
    const body = await response.json();

    expect(response.status).toBe(400);
    expect(body).toMatchObject({
      ok: false,
      code: "INVALID_REQUEST",
    });
    expect(body.fieldErrors).toBeDefined();
    expect(mocks.createRow).not.toHaveBeenCalled();
  });

  it("rejects an oversized request before persistence", async () => {
    const response = await POST(
      createRequest({ ...validPayload, message: "x".repeat(17_000) }),
    );

    expect(response.status).toBe(413);
    await expect(response.json()).resolves.toMatchObject({
      ok: false,
      code: "PAYLOAD_TOO_LARGE",
    });
    expect(mocks.createRow).not.toHaveBeenCalled();
  });

  it("rejects a filled honeypot without calling Appwrite", async () => {
    const response = await POST(
      createRequest({ ...validPayload, website: "bot.example" }),
    );

    expect(response.status).toBe(400);
    expect(mocks.createRow).not.toHaveBeenCalled();
    expect(mocks.logEvent).toHaveBeenCalledWith("submission_rejected", {
      reason: "honeypot",
    });
  });

  it("returns Retry-After when the mocked rate limit is exhausted", async () => {
    mocks.checkRateLimit.mockReturnValue({
      allowed: false,
      remaining: 0,
      retryAfterSeconds: 75,
    });

    const response = await POST(createRequest());

    expect(response.status).toBe(429);
    expect(response.headers.get("retry-after")).toBe("75");
    expect(mocks.createRow).not.toHaveBeenCalled();
  });

  it("returns a safe service error when mocked Appwrite persistence fails", async () => {
    mocks.createRow.mockRejectedValue(
      new Error("secret Appwrite response must not leak"),
    );

    const response = await POST(createRequest());
    const body = await response.json();

    expect(response.status).toBe(503);
    expect(body).toEqual({
      ok: false,
      code: "SERVICE_UNAVAILABLE",
      message: "The enquiry could not be saved. Please try again later.",
    });
    expect(JSON.stringify(body)).not.toContain("secret Appwrite");
    expect(mocks.queueEmail).not.toHaveBeenCalled();
  });

  it("saves the enquiry but records failure when mocked email dispatch fails", async () => {
    mocks.queueEmail.mockRejectedValue(new Error("mock Resend unavailable"));

    const response = await POST(createRequest());

    expect(response.status).toBe(201);
    await expect(response.json()).resolves.toEqual({
      ok: true,
      reference: "ENQ-123",
    });
    expect(mocks.markEmailFailed).toHaveBeenCalledWith("ENQ-123");
    expect(mocks.logFailure).toHaveBeenCalledWith(
      "email_queue_failed",
      expect.any(Error),
    );
  });

  it("suppresses duplicate requests using the existing reference", async () => {
    mocks.getDuplicate.mockReturnValue("ENQ-EXISTING");

    const response = await POST(createRequest());

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({
      ok: true,
      reference: "ENQ-EXISTING",
    });
    expect(mocks.createRow).not.toHaveBeenCalled();
    expect(mocks.queueEmail).not.toHaveBeenCalled();
  });
});
