// @vitest-environment node

import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  getServerEnv: vi.fn(),
}));

vi.mock("@/lib/env/server", () => ({
  getServerEnv: mocks.getServerEnv,
}));

import { GET } from "@/app/api/health/route";

describe("GET /api/health", () => {
  beforeEach(() => {
    mocks.getServerEnv.mockReturnValue({
      APPWRITE_EMAIL_FUNCTION_ID: "send-enquiry-email",
    });
  });

  it("reports readiness without exposing configuration details", async () => {
    const response = GET();

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ status: "ok" });
    expect(response.headers.get("cache-control")).toContain("no-store");
    expect(response.headers.get("x-robots-tag")).toBe("noindex, nofollow");
  });

  it("fails safely when production configuration is incomplete", async () => {
    mocks.getServerEnv.mockImplementation(() => {
      throw new Error("secret configuration detail");
    });

    const response = GET();

    expect(response.status).toBe(503);
    await expect(response.json()).resolves.toEqual({
      status: "unavailable",
    });
  });

  it("requires the email function before reporting production readiness", async () => {
    mocks.getServerEnv.mockReturnValue({
      APPWRITE_EMAIL_FUNCTION_ID: undefined,
    });

    const response = GET();

    expect(response.status).toBe(503);
  });
});
