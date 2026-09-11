import Link from "next/link";
import type { AIProject, Lang } from "@/lib/types";
import { getDictionary } from "@/lib/dictionary";

export default function AIProjectCard({
  project,
  lang,
}: {
  project: AIProject;
  lang: Lang;
}) {
  const dict = getDictionary(lang);

  return (
    <div className="hover-lift flex flex-col justify-between rounded-2xl border border-teal/25 bg-card p-6 shadow-sm hover:border-transparent hover:shadow-xl sm:p-8">
      <div>
        <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-teal-dark">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-teal" aria-hidden />
          {project.builtWith[lang]}
        </div>
        <h3 className="mb-2 font-serif text-xl font-semibold text-foreground sm:text-2xl">
          {project.title[lang]}
        </h3>
        <p className="mb-4 text-sm font-medium text-foreground/80">
          {project.tagline[lang]}
        </p>
        <p className="text-sm leading-relaxed text-muted">
          {project.summary[lang]}
        </p>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-teal px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-dark"
        >
          {dict.ai.launchTool} <span aria-hidden>&rarr;</span>
        </a>
        {lang === "es" && (
          <span className="text-xs font-medium text-muted">
            {dict.ai.englishTool}
          </span>
        )}
        <Link
          href={`/${lang}/ai/${project.slug}`}
          className="link-underline text-sm font-semibold text-accent"
        >
          {dict.work.viewCaseStudy}
        </Link>
      </div>
    </div>
  );
}
