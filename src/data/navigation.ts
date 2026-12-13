export type NavKey =
  | "home"
  | "about"
  | "services"
  | "industries"
  | "work"
  | "contact";

export interface NavigationLink {
  key: NavKey;
  href: string;
}

export const mainNavigation: NavigationLink[] = [
  { key: "home", href: "/" },
  { key: "about", href: "/about" },
  { key: "services", href: "/services" },
  { key: "industries", href: "/industries" },
  { key: "work", href: "/our-work" },
  { key: "contact", href: "/contact" },
];
