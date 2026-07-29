import { z } from "zod";

const requiredText = (label: string, max: number) =>
  z.string().trim().min(1, `${label} is required.`).max(max);

const optionalText = (max: number) => z.string().trim().max(max);

const listSchema = (label: string) =>
  z
    .array(requiredText(label, 160))
    .min(1, `Add at least one ${label.toLowerCase()}.`)
    .max(12);

export const projectCategories = [
  "Acrylic Displays",
  "Signage",
  "Exhibitions",
  "Engraving",
  "Joinery",
  "Promotional Products",
] as const;

export const siteContentSchema = z.object({
  schemaVersion: z.literal(1),
  general: z.object({
    companyName: requiredText("Company name", 160),
    shortName: requiredText("Short company name", 80),
    description: requiredText("Company description", 400),
    email: z.email(),
    phone: optionalText(40),
    whatsapp: optionalText(40),
    address: optionalText(240),
    city: requiredText("City", 80),
    country: requiredText("Country", 80),
    operatingHours: optionalText(160),
  }),
  home: z.object({
    eyebrow: requiredText("Homepage eyebrow", 100),
    headlineStart: requiredText("Headline opening", 100),
    headlineAccent: requiredText("Highlighted headline", 100),
    headlineEnd: requiredText("Headline ending", 100),
    description: requiredText("Homepage description", 500),
    introEyebrow: requiredText("Introduction eyebrow", 100),
    introTitle: requiredText("Introduction title", 300),
    introDescription: requiredText("Introduction description", 700),
    servicesTitle: requiredText("Services title", 240),
    servicesDescription: requiredText("Services description", 500),
    projectsTitle: requiredText("Projects title", 240),
    projectsDescription: requiredText("Projects description", 500),
  }),
  about: z.object({
    heroTitle: requiredText("About page title", 240),
    heroDescription: requiredText("About page description", 700),
    overviewTitle: requiredText("Overview title", 300),
    overviewParagraphs: z
      .array(requiredText("Overview paragraph", 1200))
      .min(1)
      .max(6),
    mission: requiredText("Mission", 900),
    vision: requiredText("Vision", 900),
  }),
  contact: z.object({
    heroTitle: requiredText("Contact page title", 240),
    heroDescription: requiredText("Contact page description", 700),
  }),
  services: z
    .array(
      z.object({
        title: requiredText("Service title", 160),
        slug: z
          .string()
          .trim()
          .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
          .max(80),
        shortDescription: requiredText("Short description", 500),
        detailedDescription: requiredText("Detailed description", 1600),
        industries: listSchema("Industry"),
        capabilities: listSchema("Capability"),
        applications: listSchema("Application"),
        icon: z.enum([
          "display",
          "signage",
          "exhibition",
          "bending",
          "joinery",
          "promotional",
          "maintenance",
        ]),
        image: z.object({
          src: z.string().trim().max(300),
          alt: requiredText("Image alternative text", 240),
          status: z.literal("placeholder"),
        }),
        seoTitle: requiredText("SEO title", 160),
        seoDescription: requiredText("SEO description", 320),
        contentStatus: z.literal("draft-client-review"),
      }),
    )
    .min(1)
    .max(20)
    .superRefine((items, context) => {
      const slugs = new Set<string>();
      items.forEach((item, index) => {
        if (slugs.has(item.slug)) {
          context.addIssue({
            code: "custom",
            message: "Service URLs must be unique.",
            path: [index, "slug"],
          });
        }
        slugs.add(item.slug);
      });
    }),
  projects: z
    .array(
      z.object({
        id: z
          .string()
          .trim()
          .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
          .max(80),
        title: requiredText("Project title", 160),
        category: z.enum(projectCategories),
        description: optionalText(700),
        imageUrl: optionalText(500).refine(
          (value) =>
            value === "" ||
            value.startsWith("/") ||
            /^https:\/\/[^\s]+$/i.test(value),
          "Use an HTTPS URL or a local path beginning with /.",
        ),
        imageAlt: optionalText(240),
      }),
    )
    .max(60)
    .superRefine((items, context) => {
      const ids = new Set<string>();
      items.forEach((item, index) => {
        if (ids.has(item.id)) {
          context.addIssue({
            code: "custom",
            message: "Project IDs must be unique.",
            path: [index, "id"],
          });
        }
        ids.add(item.id);
      });
    }),
});

export type SiteContent = z.infer<typeof siteContentSchema>;
export type CmsService = SiteContent["services"][number];
export type CmsProject = SiteContent["projects"][number];
