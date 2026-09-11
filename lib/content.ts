import type { CaseStudy, AIProject, CaseStudyCategory } from "./types";

import tresCruces from "@/content/case-studies/tres-cruces-brand-positioning.json";
import heinekenPortfolio from "@/content/case-studies/heineken-portfolio-expansion.json";
import digitalGirls from "@/content/case-studies/digital-girls-peru.json";
import humydry from "@/content/case-studies/humydry-innovation.json";
import cocaCola from "@/content/case-studies/coca-cola-fifa-world-cup.json";
import sprite from "@/content/case-studies/sprite-borntorfrsh.json";
import masCerca from "@/content/case-studies/mascerca-ecommerce.json";

import marketingBuddy from "@/content/ai-projects/marketing-buddy.json";
import ikigaiCompanion from "@/content/ai-projects/ikigai-companion.json";

export const caseStudies: CaseStudy[] = [
  tresCruces,
  heinekenPortfolio,
  digitalGirls,
  humydry,
  cocaCola,
  sprite,
  masCerca,
] as CaseStudy[];

export const aiProjects: AIProject[] = [
  marketingBuddy,
  ikigaiCompanion,
] as AIProject[];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((cs) => cs.slug === slug);
}

export function getAIProjectBySlug(slug: string): AIProject | undefined {
  return aiProjects.find((p) => p.slug === slug);
}

export function getFeaturedCaseStudies(): CaseStudy[] {
  return caseStudies.filter((cs) => cs.featured);
}

export function getCaseStudiesByCategory(
  category: CaseStudyCategory
): CaseStudy[] {
  return caseStudies.filter((cs) => cs.category === category);
}

export const categories: {
  key: CaseStudyCategory;
  label: { en: string; es: string };
}[] = [
  {
    key: "brand-strategy",
    label: { en: "Brand Strategy", es: "Estrategia de Marca" },
  },
  {
    key: "innovation",
    label: { en: "Innovation", es: "Innovación" },
  },
  {
    key: "digital-marketing",
    label: { en: "Digital Marketing", es: "Marketing Digital" },
  },
];

/** Visual accent identity per category — colors only, no copy. */
export const categoryColors: Record<
  CaseStudyCategory,
  { text: string; bg: string; border: string; dot: string }
> = {
  "brand-strategy": {
    text: "text-accent-dark",
    bg: "bg-accent-soft",
    border: "border-accent",
    dot: "bg-accent",
  },
  innovation: {
    text: "text-teal-dark",
    bg: "bg-teal-soft",
    border: "border-teal",
    dot: "bg-teal",
  },
  "digital-marketing": {
    text: "text-gold-dark",
    bg: "bg-gold-soft",
    border: "border-gold",
    dot: "bg-gold",
  },
};
