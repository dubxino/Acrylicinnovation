import { z } from "zod";
import { services } from "@/config/services";

const normalizeSingleLine = (value: string) =>
  value.replace(/\s+/g, " ").trim();

const optionalSingleLine = (maximum: number) =>
  z
    .string()
    .max(maximum)
    .transform(normalizeSingleLine)
    .optional()
    .default("");

export const enquirySchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Enter your full name.")
      .max(100)
      .transform(normalizeSingleLine),
    company: optionalSingleLine(150),
    email: z
      .email("Enter a valid email address.")
      .max(254)
      .transform((value) => value.trim().toLowerCase()),
    phone: z
      .string()
      .trim()
      .min(5, "Enter a phone number.")
      .max(30)
      .regex(/^[0-9+().\-\s]+$/, "Enter a valid phone number.")
      .transform(normalizeSingleLine),
    service: optionalSingleLine(80).refine(
      (value) =>
        value === "" || services.some((service) => service.slug === value),
      "Select a valid service.",
    ),
    projectLocation: optionalSingleLine(150),
    message: z
      .string()
      .trim()
      .min(10, "Tell us a little more about your project.")
      .max(3000, "Keep the project description below 3,000 characters.")
      .transform((value) => value.replace(/\r\n/g, "\n").trim()),
    sourcePage: optionalSingleLine(500).refine(
      (value) => value === "" || /^\/[A-Za-z0-9/_-]*$/.test(value),
      "Select a valid source page.",
    ),
    consent: z
      .boolean()
      .refine(
        (value) => value,
        "Consent is required before submitting an enquiry.",
      ),
    website: z.string().max(200).optional().default(""),
  })
  .strict();

export type EnquiryFormInput = z.input<typeof enquirySchema>;
export type EnquirySubmission = z.output<typeof enquirySchema>;
