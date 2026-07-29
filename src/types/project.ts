export type ProjectCategory =
  | "Acrylic Displays"
  | "Signage"
  | "Exhibitions"
  | "Engraving"
  | "Joinery"
  | "Promotional Products";

export type ProjectPlaceholder = {
  id: string;
  title: string;
  category: ProjectCategory;
  imageStatus: "placeholder";
};
