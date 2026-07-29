import { describe, expect, it } from "vitest";
import {
  buildCustomerEmail,
  buildInternalEmail,
} from "../../appwrite/functions/send-enquiry-email/src/templates";
import type { EnquiryRow } from "../../appwrite/functions/send-enquiry-email/src/types";
import {
  escapeHtml,
  escapeMultilineHtml,
  safeSingleLine,
} from "../../appwrite/functions/send-enquiry-email/src/utils";

function createEnquiry(
  override: Partial<EnquiryRow> = {},
): EnquiryRow {
  return {
    $id: "ENQ-123",
    $createdAt: "2026-07-29T08:00:00.000Z",
    name: "Aman Shah",
    company: "Example LLC",
    email: "aman@example.com",
    phone: "+971 50 123 4567",
    service: "signage-solutions",
    subject: "",
    projectLocation: "Dubai",
    message: "A reception sign is required.",
    sourcePage: "/contact",
    status: "new",
    emailStatus: "pending",
    ipHash: "hashed",
    userAgent: "test",
    consent: true,
    createdAt: "2026-07-29T08:00:00.000Z",
    ...override,
  } as EnquiryRow;
}

describe("email input safety", () => {
  it("escapes all significant HTML characters", () => {
    expect(escapeHtml(`<script data-x="1">'&</script>`)).toBe(
      "&lt;script data-x=&quot;1&quot;&gt;&#039;&amp;&lt;/script&gt;",
    );
    expect(escapeMultilineHtml("first\n<second>")).toBe(
      "first<br />&lt;second&gt;",
    );
  });

  it("removes header-breaking newlines and enforces a maximum length", () => {
    expect(safeSingleLine(" Aman\r\nBcc: attacker@example.com ", 12)).toBe(
      "Aman Bcc: at",
    );
  });

  it("escapes enquiry data in HTML and keeps subjects server-controlled", () => {
    const enquiry = createEnquiry({
      name: "Aman\r\nBcc: attacker@example.com",
      message: `<img src=x onerror="alert(1)">\nSecond line`,
    });

    const internal = buildInternalEmail(enquiry);
    const customer = buildCustomerEmail(enquiry);

    expect(internal.html).not.toContain("<img src=x");
    expect(internal.html).toContain(
      "&lt;img src=x onerror=&quot;alert(1)&quot;&gt;<br />Second line",
    );
    expect(internal.subject).not.toMatch(/[\r\n]/);
    expect(internal.subject).toContain("Signage Solutions");
    expect(customer.subject).toContain("Acrylic Innovations");
    expect(customer.subject).not.toContain("attacker@example.com");
  });
});
