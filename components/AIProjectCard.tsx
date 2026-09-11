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
    <div className="hover-lift flex flex-col justify-between rounded-2xl border border-border bg-transparent p-6 transition-colors sm:p-8">
      <div>
        <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-accent">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
          {project.builtWith[lang]}
        </div>
        <h3 className="mb-2 font-display text-xl font-bold text-foreground sm:text-2xl">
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
          className="btn-press inline-flex items-center gap-1.5 rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-ink hover:bg-accent-dark"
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
