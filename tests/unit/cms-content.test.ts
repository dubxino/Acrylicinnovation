import { describe, expect, it } from "vitest";
import { defaultSiteContent } from "@/content/default-site-content";
import { siteContentSchema } from "@/lib/cms/schema";

describe("siteContentSchema", () => {
  it("accepts the complete default website content", () => {
    expect(siteContentSchema.safeParse(defaultSiteContent).success).toBe(true);
  });

  it("rejects an unsafe remote project image URL", () => {
    const value = structuredClone(defaultSiteContent);
    value.projects[0].imageUrl = "http://example.com/project.jpg";

    expect(siteContentSchema.safeParse(value).success).toBe(false);
  });

  it("rejects duplicate project IDs", () => {
    const value = structuredClone(defaultSiteContent);
    value.projects[1].id = value.projects[0].id;

    expect(siteContentSchema.safeParse(value).success).toBe(false);
  });

  it("requires at least one service capability", () => {
    const value = structuredClone(defaultSiteContent);
    value.services[0].capabilities = [];

    expect(siteContentSchema.safeParse(value).success).toBe(false);
  });
});
