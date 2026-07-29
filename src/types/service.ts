export type ServiceIconId =
  | "display"
  | "signage"
  | "exhibition"
  | "bending"
  | "joinery"
  | "promotional"
  | "maintenance";

export type ServiceImage = {
  src: `/images/services/${string}`;
  alt: string;
  status: "placeholder";
};

export type Service = {
  title: string;
  slug: string;
  shortDescription: string;
  detailedDescription: string;
  industries: readonly string[];
  capabilities: readonly string[];
  applications: readonly string[];
  icon: ServiceIconId;
  image: ServiceImage;
  seoTitle: string;
  seoDescription: string;
  contentStatus: "draft-client-review";
};
