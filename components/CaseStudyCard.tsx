import Link from "next/link";
import type { CaseStudy, Lang } from "@/lib/types";
import { categories } from "@/lib/content";
import { getDictionary } from "@/lib/dictionary";

export default function CaseStudyCard({
  caseStudy,
  lang,
}: {
  caseStudy: CaseStudy;
  lang: Lang;
}) {
  const dict = getDictionary(lang);
  const categoryLabel = categories.find((c) => c.key === caseStudy.category)
    ?.label[lang];

  return (
    <Link
      href={`/${lang}/work/${caseStudy.slug}`}
      className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
    >
      <div>
        <div className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-accent">
          <span>{categoryLabel}</span>
          <span className="text-border">&middot;</span>
          <span className="text-muted">{caseStudy.year}</span>
        </div>
        <h3 className="mb-2 font-serif text-xl font-semibold text-foreground">
          {caseStudy.title[lang]}
        </h3>
        <p className="mb-4 text-sm text-muted">{caseStudy.client}</p>
        <p className="text-sm leading-relaxed text-foreground/80">
          {caseStudy.summary[lang]}
        </p>
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        {caseStudy.tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-accent-soft px-2.5 py-1 text-xs font-medium text-accent-dark"
          >
            {tag}
          </span>
        ))}
      </div>
      <span className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-accent group-hover:gap-2 transition-all">
        {dict.work.viewCaseStudy} <span aria-hidden>&rarr;</span>
      </span>
    </Link>
  );
}
