import { describe, expect, it } from "vitest";
import { enquirySchema } from "@/lib/validations/enquiry";

const validEnquiry = {
  name: "  Aman   Shah  ",
  company: "  Acrylic   Client  ",
  email: "AMAN@EXAMPLE.COM",
  phone: " +971 50 123 4567 ",
  service: "signage-solutions",
  projectLocation: " Dubai   Marina ",
  message: "  We need a custom acrylic reception sign.  ",
  sourcePage: "/contact",
  consent: true,
  website: "",
};

describe("enquirySchema", () => {
  it("normalizes valid single-line fields and email addresses", () => {
    const result = enquirySchema.parse(validEnquiry);

    expect(result).toMatchObject({
      name: "Aman Shah",
      company: "Acrylic Client",
      email: "aman@example.com",
      phone: "+971 50 123 4567",
      projectLocation: "Dubai Marina",
    });
  });

  it.each([
    ["missing name", { name: "" }],
    ["invalid email", { email: "not-an-email" }],
    ["invalid phone", { phone: "call-me" }],
    ["oversized message", { message: "x".repeat(3_001) }],
    ["unknown service", { service: "unlisted-service" }],
    ["external source page", { sourcePage: "https://attacker.example" }],
  ])("rejects %s", (_label, override) => {
    expect(
      enquirySchema.safeParse({ ...validEnquiry, ...override }).success,
    ).toBe(false);
  });

  it("rejects undeclared transport and recipient fields", () => {
    const result = enquirySchema.safeParse({
      ...validEnquiry,
      recipient: "attacker@example.com",
      subject: "Injected subject",
    });

    expect(result.success).toBe(false);
  });
});
