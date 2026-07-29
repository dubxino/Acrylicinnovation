import type { ProjectCategory, ProjectPlaceholder } from "@/types/project";

export const projectCategories = [
  "Acrylic Displays",
  "Signage",
  "Exhibitions",
  "Engraving",
  "Joinery",
  "Promotional Products",
] as const satisfies readonly ProjectCategory[];

export const projectPlaceholders = projectCategories.map(
  (category, index): ProjectPlaceholder => ({
    id: `project-${String(index + 1).padStart(2, "0")}`,
    title: `Project ${String(index + 1).padStart(2, "0")}`,
    category,
    imageStatus: "placeholder",
  }),
);
