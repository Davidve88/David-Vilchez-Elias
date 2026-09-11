import Link from "next/link";
import { notFound } from "next/navigation";
import { isValidLang, languages, getDictionary } from "@/lib/dictionary";
import { caseStudies, getCaseStudyBySlug, categories, categoryColors } from "@/lib/content";
import Section from "@/components/Section";
import Reveal from "@/components/Reveal";
import type { Lang } from "@/lib/types";

export function generateStaticParams() {
  return languages.flatMap((lang) =>
    caseStudies.map((cs) => ({ lang, slug: cs.slug }))
  );
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang: rawLang, slug } = await params;
  if (!isValidLang(rawLang)) notFound();
  const lang: Lang = rawLang;
  const dict = getDictionary(lang);

  const caseStudy = getCaseStudyBySlug(slug);
  if (!caseStudy) notFound();

  const categoryLabel = categories.find((c) => c.key === caseStudy.category)
    ?.label[lang];
  const colors = categoryColors[caseStudy.category];

  const sections: { key: keyof typeof dict.caseStudy; content: string }[] = [
    { key: "context", content: caseStudy.context[lang] },
    { key: "objective", content: caseStudy.objective[lang] },
    { key: "contribution", content: caseStudy.contribution[lang] },
    { key: "process", content: caseStudy.process[lang] },
    { key: "insights", content: caseStudy.insights[lang] },
    { key: "outcomes", content: caseStudy.outcomes[lang] },
    { key: "learnings", content: caseStudy.learnings[lang] },
    { key: "strategicApproach", content: caseStudy.strategicApproach[lang] },
    { key: "strategy", content: caseStudy.strategy[lang] },
  ];

  return (
    <Section className="pt-14">
      <Link
        href={`/${lang}/work`}
        className="link-underline mb-8 inline-flex items-center gap-1.5 text-sm font-semibold text-accent"
      >
        <span aria-hidden>&larr;</span> {dict.work.backToWork}
      </Link>

      <Reveal>
        <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide">
          <span className={`inline-block h-1.5 w-1.5 rounded-full ${colors.dot}`} aria-hidden />
          <span className={colors.text}>{categoryLabel}</span>
          <span className="text-border">&middot;</span>
          <span className="text-muted">{caseStudy.year}</span>
        </div>

        <h1 className="mb-6 font-serif text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl">
          {caseStudy.title[lang]}
        </h1>
      </Reveal>

      <Reveal delay={80} className="mb-10 grid grid-cols-2 gap-4 rounded-2xl border border-border bg-card p-6 sm:grid-cols-4">
        <div>
          <p className="text-xs uppercase tracking-wide text-muted">
            {dict.caseStudy.client}
          </p>
          <p className="text-sm font-medium text-foreground">{caseStudy.client}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-wide text-muted">
            {dict.caseStudy.industry}
          </p>
          <p className="text-sm font-medium text-foreground">{caseStudy.industry}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-wide text-muted">
            {dict.caseStudy.year}
          </p>
          <p className="text-sm font-medium text-foreground">{caseStudy.year}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-wide text-muted">
            {dict.caseStudy.role}
          </p>
          <p className="text-sm font-medium text-foreground">{caseStudy.role[lang]}</p>
        </div>
      </Reveal>

      <div className="mb-10 flex flex-wrap gap-2">
        {caseStudy.tags.map((tag) => (
          <span
            key={tag}
            className={`rounded-full px-3 py-1 text-xs font-medium ${colors.bg} ${colors.text}`}
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="flex flex-col gap-10">
        {sections.map((section, i) => (
          <Reveal key={section.key} delay={i * 40}>
            <h2 className="mb-3 font-serif text-2xl font-semibold text-foreground">
              {dict.caseStudy[section.key]}
            </h2>
            <p className="max-w-3xl whitespace-pre-line text-base leading-relaxed text-foreground/85">
              {section.content}
            </p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
