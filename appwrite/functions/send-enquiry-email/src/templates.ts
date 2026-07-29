import type { EnquiryRow } from "./types.js";
import {
  escapeHtml,
  escapeMultilineHtml,
  safeSingleLine,
} from "./utils.js";

const serviceLabels: Record<string, string> = {
  "acrylic-display-manufacturing": "Acrylic Display Manufacturing",
  "signage-solutions": "Signage Solutions",
  "exhibition-displays": "Exhibition Displays and Stands",
  "acrylic-bending-moulding": "Acrylic Bending and Moulding",
  "joinery-works": "Joinery Works",
  "promotional-items": "Promotional Items",
  "maintenance-services": "Maintenance Services",
};

const shellStart = `
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <style>
      body { margin: 0; padding: 0; background: #f4f5f2; color: #171a19; font-family: Arial, Helvetica, sans-serif; }
      .outer { width: 100%; background: #f4f5f2; padding: 28px 12px; }
      .card { width: 100%; max-width: 640px; margin: 0 auto; background: #ffffff; border: 1px solid #d9ddda; }
      .header { padding: 26px 32px; background: #111514; color: #ffffff; }
      .brand { margin: 0; font-size: 15px; font-weight: 700; letter-spacing: 1.4px; text-transform: uppercase; }
      .brand-sub { display: block; margin-top: 3px; color: #9ecfca; font-size: 11px; font-weight: 400; letter-spacing: 1.8px; }
      .content { padding: 32px; }
      .eyebrow { margin: 0 0 10px; color: #087f83; font-size: 11px; font-weight: 700; letter-spacing: 1.6px; text-transform: uppercase; }
      h1 { margin: 0; color: #171a19; font-size: 28px; line-height: 1.2; }
      p { color: #525957; font-size: 15px; line-height: 1.7; }
      .reference { margin: 24px 0; padding: 16px; border-left: 3px solid #087f83; background: #e9f4f2; color: #171a19; font-family: monospace; font-size: 14px; }
      .details { width: 100%; margin-top: 26px; border-collapse: collapse; }
      .details th, .details td { padding: 12px 0; border-bottom: 1px solid #e4e7e5; text-align: left; vertical-align: top; font-size: 14px; line-height: 1.6; }
      .details th { width: 34%; padding-right: 18px; color: #6a716f; font-weight: 600; }
      .details td { color: #171a19; }
      .message { margin-top: 24px; padding: 18px; background: #f7f7f4; color: #343a38; font-size: 14px; line-height: 1.75; }
      .footer { padding: 20px 32px; border-top: 1px solid #d9ddda; color: #747b78; font-size: 12px; line-height: 1.6; }
      @media only screen and (max-width: 560px) {
        .outer { padding: 0; }
        .card { border-left: 0; border-right: 0; }
        .header, .content, .footer { padding-left: 20px; padding-right: 20px; }
        h1 { font-size: 24px; }
        .details th, .details td { display: block; width: auto; padding: 8px 0; }
        .details th { border-bottom: 0; padding-top: 14px; padding-bottom: 0; }
      }
    </style>
  </head>
  <body>
    <div class="outer">
      <div class="card">
        <div class="header">
          <p class="brand">Acrylic <span class="brand-sub">Innovations</span></p>
        </div>
`;

const shellEnd = `
        <div class="footer">
          Acrylic Innovations Glass &amp; Plastic Engraving LLC<br />
          Dubai, United Arab Emirates
        </div>
      </div>
    </div>
  </body>
</html>
`;

function serviceName(slug: string) {
  return serviceLabels[slug] ?? "General enquiry";
}

function detailRow(label: string, value: string) {
  return `<tr><th>${escapeHtml(label)}</th><td>${escapeHtml(value || "Not provided")}</td></tr>`;
}

export function buildInternalEmail(enquiry: EnquiryRow) {
  const service = serviceName(enquiry.service);
  const name = safeSingleLine(enquiry.name, 100) || "Website visitor";
  const subject = `New Website Enquiry – ${service} – ${name}`;
  const html = `${shellStart}
        <div class="content">
          <p class="eyebrow">New website enquiry</p>
          <h1>${escapeHtml(service)}</h1>
          <div class="reference">Reference: ${escapeHtml(enquiry.$id)}</div>
          <table class="details" role="presentation">
            ${detailRow("Date", enquiry.createdAt || enquiry.$createdAt)}
            ${detailRow("Name", name)}
            ${detailRow("Company", safeSingleLine(enquiry.company, 150))}
            ${detailRow("Email", safeSingleLine(enquiry.email, 254))}
            ${detailRow("Phone", safeSingleLine(enquiry.phone, 30))}
            ${detailRow("Service", service)}
            ${detailRow("Project location", safeSingleLine(enquiry.projectLocation, 150))}
            ${detailRow("Source page", safeSingleLine(enquiry.sourcePage, 500))}
          </table>
          <div class="message"><strong>Project description</strong><br /><br />${escapeMultilineHtml(enquiry.message)}</div>
        </div>
${shellEnd}`;
  const text = [
    "New website enquiry",
    `Reference: ${enquiry.$id}`,
    `Date: ${enquiry.createdAt || enquiry.$createdAt}`,
    `Name: ${name}`,
    `Company: ${safeSingleLine(enquiry.company, 150) || "Not provided"}`,
    `Email: ${safeSingleLine(enquiry.email, 254)}`,
    `Phone: ${safeSingleLine(enquiry.phone, 30)}`,
    `Service: ${service}`,
    `Project location: ${safeSingleLine(enquiry.projectLocation, 150) || "Not provided"}`,
    `Source page: ${safeSingleLine(enquiry.sourcePage, 500) || "Not provided"}`,
    "",
    "Project description:",
    enquiry.message,
  ].join("\n");

  return { subject, html, text };
}

export function buildCustomerEmail(enquiry: EnquiryRow) {
  const name = safeSingleLine(enquiry.name, 100) || "there";
  const subject = "We Received Your Enquiry – Acrylic Innovations";
  const html = `${shellStart}
        <div class="content">
          <p class="eyebrow">Enquiry received</p>
          <h1>Thank you, ${escapeHtml(name)}.</h1>
          <p>Your project enquiry has been received by Acrylic Innovations.</p>
          <div class="reference">Reference: ${escapeHtml(enquiry.$id)}</div>
          <p>Keep this reference if you need to identify the submission later. This confirmation does not promise a specific response time.</p>
        </div>
${shellEnd}`;
  const text = [
    `Thank you, ${name}.`,
    "",
    "Your project enquiry has been received by Acrylic Innovations.",
    `Reference: ${enquiry.$id}`,
    "",
    "Keep this reference if you need to identify the submission later.",
    "This confirmation does not promise a specific response time.",
  ].join("\n");

  return { subject, html, text };
}
