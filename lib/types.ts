export type Lang = "en" | "es";

export type LocalizedString = {
  en: string;
  es: string;
};

export type CaseStudyCategory =
  | "brand-strategy"
  | "innovation"
  | "digital-marketing";

export interface CaseStudy {
  slug: string;
  category: CaseStudyCategory;
  client: string;
  industry: string;
  year: string;
  role: LocalizedString;
  tags: string[];
  featured: boolean;
  title: LocalizedString;
  summary: LocalizedString;
  context: LocalizedString;
  objective: LocalizedString;
  contribution: LocalizedString;
  process: LocalizedString;
  insights: LocalizedString;
  outcomes: LocalizedString;
  learnings: LocalizedString;
  strategicApproach: LocalizedString;
  strategy: LocalizedString;
}

export interface AIProject {
  slug: string;
  url: string;
  year: string;
  builtWith: LocalizedString;
  title: LocalizedString;
  tagline: LocalizedString;
  summary: LocalizedString;
  problem: LocalizedString;
  whoFor: LocalizedString;
  howItWorks: LocalizedString;
}
