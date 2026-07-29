import type {
  FooterNavigationGroup,
  NavigationItem,
} from "@/types/navigation";

export const mainNavigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
] as const satisfies readonly NavigationItem[];

export const footerNavigation = [
  ...mainNavigation,
  { label: "Privacy Policy", href: "/privacy-policy" },
] as const satisfies readonly NavigationItem[];

export const footerNavigationGroups = [
  {
    title: "Company",
    items: [
      { label: "About", href: "/about" },
      { label: "Projects", href: "/projects" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Services",
    items: [{ label: "View All Services", href: "/services" }],
  },
  {
    title: "Legal",
    items: [{ label: "Privacy Policy", href: "/privacy-policy" }],
  },
] as const satisfies readonly FooterNavigationGroup[];
