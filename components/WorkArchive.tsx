"use client";

import { useState } from "react";
import type { CaseStudy, CaseStudyCategory, Lang } from "@/lib/types";
import { categories } from "@/lib/content";
import { getDictionary } from "@/lib/dictionary";
import CaseStudyCard from "./CaseStudyCard";

export default function WorkArchive({
  lang,
  caseStudies,
}: {
  lang: Lang;
  caseStudies: CaseStudy[];
}) {
  const dict = getDictionary(lang);
  const [active, setActive] = useState<CaseStudyCategory | "all">("all");

  const filtered =
    active === "all"
      ? caseStudies
      : caseStudies.filter((cs) => cs.category === active);

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        <button
          onClick={() => setActive("all")}
          className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
            active === "all"
              ? "border-accent bg-accent text-white"
              : "border-border text-muted hover:border-accent hover:text-accent-dark"
          }`}
        >
          {dict.work.allCategories}
        </button>
        {categories.map((cat) => (
          <button
            key={cat.key}
            onClick={() => setActive(cat.key)}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
              active === cat.key
                ? "border-accent bg-accent text-white"
                : "border-border text-muted hover:border-accent hover:text-accent-dark"
            }`}
          >
            {cat.label[lang]}
          </button>
        ))}
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((cs) => (
          <CaseStudyCard key={cs.slug} caseStudy={cs} lang={lang} />
        ))}
      </div>
    </div>
  );
}
