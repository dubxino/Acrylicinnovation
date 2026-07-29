export type NavigationItem = {
  label: string;
  href: "/" | `/${string}`;
};

export type FooterNavigationGroup = {
  title: string;
  items: readonly NavigationItem[];
};
