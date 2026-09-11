import Link from "next/link";
import type { CaseStudy, Lang } from "@/lib/types";
import { categories, categoryColors } from "@/lib/content";
import { getDictionary } from "@/lib/dictionary";

export default function CaseStudyCard({
  caseStudy,
  lang,
  featuredLarge = false,
}: {
  caseStudy: CaseStudy;
  lang: Lang;
  featuredLarge?: boolean;
}) {
  const dict = getDictionary(lang);
  const categoryLabel = categories.find((c) => c.key === caseStudy.category)
    ?.label[lang];
  const colors = categoryColors[caseStudy.category];

  return (
    <Link
      href={`/${lang}/work/${caseStudy.slug}`}
      className={`hover-lift group flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-sm hover:border-transparent hover:shadow-xl sm:p-8 ${
        featuredLarge ? "sm:col-span-2 sm:row-span-1" : ""
      }`}
    >
      <div>
        <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide">
          <span className={`inline-block h-1.5 w-1.5 rounded-full ${colors.dot}`} aria-hidden />
          <span className={colors.text}>{categoryLabel}</span>
          <span className="text-border">&middot;</span>
          <span className="text-muted">{caseStudy.year}</span>
        </div>
        <h3
          className={`mb-2 font-serif font-semibold leading-tight text-foreground ${
            featuredLarge ? "text-2xl sm:text-3xl" : "text-xl"
          }`}
        >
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
            className={`rounded-full px-2.5 py-1 text-xs font-medium ${colors.bg} ${colors.text}`}
          >
            {tag}
          </span>
        ))}
      </div>
      <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-accent transition-all group-hover:gap-2.5">
        {dict.work.viewCaseStudy} <span aria-hidden>&rarr;</span>
      </span>
    </Link>
  );
}
