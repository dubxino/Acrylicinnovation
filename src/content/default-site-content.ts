import { services } from "@/config/services";
import { getProjectVisual } from "@/config/visual-assets";
import { siteConfig } from "@/config/site";
import { projectPlaceholders } from "@/content/projects";
import type { SiteContent } from "@/lib/cms/schema";

export const defaultSiteContent: SiteContent = {
  schemaVersion: 1,
  general: {
    companyName: siteConfig.name,
    shortName: siteConfig.shortName,
    description: siteConfig.description,
    email: siteConfig.contact.email,
    phone: siteConfig.contact.phone,
    whatsapp: siteConfig.contact.whatsapp,
    address: siteConfig.contact.address,
    city: siteConfig.contact.city,
    country: siteConfig.contact.country,
    operatingHours: "",
  },
  home: {
    eyebrow: "Acrylic fabrication across the UAE",
    headlineStart: "Precision",
    headlineAccent: "fabrication.",
    headlineEnd: "Innovative solutions.",
    description:
      "Custom acrylic displays, signage, engraving, exhibition solutions, joinery, and promotional products for commercial spaces across the UAE.",
    introEyebrow: "Acrylic Innovations",
    introTitle:
      "Built around the way your product, message, or space needs to perform.",
    introDescription:
      "We bring acrylic fabrication, engraving, signage, exhibition displays, joinery, promotional items, and maintenance together for commercial requirements across the UAE.",
    servicesTitle: "Specialist services for ideas that need a physical form.",
    servicesDescription:
      "From a single branded piece to a coordinated commercial display requirement, choose the service that best fits your project.",
    projectsTitle: "Fabrication ideas brought into focus.",
    projectsDescription:
      "Explore representative visual concepts across acrylic displays, signage, exhibitions, engraving, joinery, and promotional work.",
  },
  about: {
    heroTitle: "Ideas shaped for real commercial spaces.",
    heroDescription:
      "Acrylic Innovations Glass & Plastic Engraving LLC is a UAE-based company focused on custom displays, signage, exhibition solutions, formed acrylic, joinery, promotional items, and maintenance.",
    overviewTitle:
      "A practical fabrication partner for presentation-led requirements.",
    overviewParagraphs: [
      "Our approved service scope brings together acrylic display manufacturing, signage, exhibitions, bending and moulding, joinery, promotional items, and maintenance.",
      "The work is intended for commercial applications where products, information, spaces, and brand elements need a clear physical presence. Detailed history, facilities, and company milestones will be added only after client confirmation.",
    ],
    mission:
      "To translate commercial requirements into considered acrylic, display, signage, joinery, and promotional solutions that fit their intended use and presentation.",
    vision:
      "To be a trusted UAE fabrication resource for businesses that value clear thinking, purposeful design, and coordinated commercial presentation.",
  },
  contact: {
    heroTitle: "Tell us what you need to create.",
    heroDescription:
      "Share the application, location, dimensions, visual direction, or other project information you already have. Confirmed contact options are shown below.",
  },
  services: services.map((service) => ({
    ...service,
    industries: [...service.industries],
    capabilities: [...service.capabilities],
    applications: [...service.applications],
    image: { ...service.image },
  })),
  projects: projectPlaceholders.map((project) => ({
    id: project.id,
    title: `${project.category} concept`,
    category: project.category,
    description:
      "Representative visual showing the finish, setting, and presentation this service can support.",
    imageUrl: getProjectVisual(project.category).src,
    imageAlt: getProjectVisual(project.category).alt,
  })),
};
