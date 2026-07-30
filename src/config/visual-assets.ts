export type SiteVisual = {
  src: string;
  alt: string;
};

export const heroVisual: SiteVisual = {
  src: "/images/hero-acrylic-workshop-v2.png",
  alt: "A finished clear acrylic retail display at a precision workshop station.",
};

export const aboutVisual: SiteVisual = {
  src: "/images/about-fabrication-workshop-v2.png",
  alt: "Precision-cut acrylic components arranged in a modern fabrication workshop.",
};

const retailVisual: SiteVisual = {
  src: "/images/project-retail-displays.png",
  alt: "Clear acrylic product displays in a refined retail interior.",
};

const signageVisual: SiteVisual = {
  src: "/images/project-corporate-signage.png",
  alt: "Layered acrylic and metal signage in a contemporary corporate reception.",
};

const exhibitionVisual: SiteVisual = {
  src: "/images/project-exhibition-stand-v2.png",
  alt: "A modern exhibition stand with curved translucent acrylic features.",
};

export const portfolioVisuals = [
  retailVisual,
  signageVisual,
  exhibitionVisual,
] as const;

const projectVisuals: Record<string, SiteVisual> = {
  "Acrylic Displays": retailVisual,
  Signage: signageVisual,
  Exhibitions: exhibitionVisual,
  Engraving: aboutVisual,
  Joinery: signageVisual,
  "Promotional Products": retailVisual,
};

const serviceVisuals: Record<string, SiteVisual> = {
  "acrylic-display-manufacturing": retailVisual,
  "signage-solutions": signageVisual,
  "exhibition-displays": exhibitionVisual,
  "acrylic-bending-moulding": aboutVisual,
  "joinery-works": signageVisual,
  "promotional-items": retailVisual,
  "maintenance-services": aboutVisual,
};

export function getProjectVisual(category: string): SiteVisual {
  return projectVisuals[category] ?? retailVisual;
}

export function getServiceVisual(slug: string): SiteVisual {
  return serviceVisuals[slug] ?? aboutVisual;
}
