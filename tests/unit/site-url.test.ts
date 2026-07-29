import { describe, expect, it } from "vitest";
import { resolveSiteUrl } from "@/config/site";

describe("resolveSiteUrl", () => {
  it("allows an HTTP localhost origin during development", () => {
    expect(resolveSiteUrl("http://localhost:3000", "development")).toBe(
      "http://localhost:3000",
    );
  });

  it("never emits a localhost canonical in a production build", () => {
    expect(resolveSiteUrl("http://localhost:3000", "production")).toBe(
      "https://www.acrylicinnovations.com",
    );
  });

  it("normalizes an approved HTTPS production origin", () => {
    expect(
      resolveSiteUrl("https://www.acrylicinnovations.com/", "production"),
    ).toBe("https://www.acrylicinnovations.com");
  });

  it.each([
    "http://acrylicinnovations.com",
    "https://acrylicinnovations.com/path",
    "not-a-url",
  ])("rejects an unsafe canonical value: %s", (value) => {
    expect(() => resolveSiteUrl(value, "production")).toThrow();
  });
});
