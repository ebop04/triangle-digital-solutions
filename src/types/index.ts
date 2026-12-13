export type ThemeVariant = "dark" | "light";

export interface NavItem {
  label: string;
  href: string;
  description?: string;
  children?: NavItem[];
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: string;
  highlights: string[];
}

export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  clientIndustry: string;
  summary: string;
  metrics?: {
    label: string;
    value: string;
  }[];
  tags: string[];
}

export interface InsightArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  readTime: string;
}

export interface ContactInquiry {
  fullName: string;
  email: string;
  company?: string;
  serviceInterest: string;
  message: string;
}
