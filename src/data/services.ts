export type ServiceKey =
  | "marketing"
  | "software"
  | "social"
  | "automation"
  | "mobile";

export interface ServiceMeta {
  key: ServiceKey;
  number: string;
  slug: string;
}

export const serviceDivisions: ServiceMeta[] = [
  {
    key: "marketing",
    number: "01",
    slug: "/services#digital-marketing-branding",
  },
  {
    key: "software",
    number: "02",
    slug: "/services#software-web-solutions",
  },
  {
    key: "social",
    number: "03",
    slug: "/services#social-media-management",
  },
  {
    key: "automation",
    number: "04",
    slug: "/services#business-automation",
  },
  {
    key: "mobile",
    number: "05",
    slug: "/services#mobile-application-development",
  },
];
