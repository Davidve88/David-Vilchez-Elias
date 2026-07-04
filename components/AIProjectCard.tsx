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
    <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
      <div>
        <div className="mb-3 text-xs font-medium uppercase tracking-wide text-accent">
          {project.builtWith[lang]}
        </div>
        <h3 className="mb-2 font-serif text-xl font-semibold text-foreground">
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
          className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-dark"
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
          className="text-sm font-medium text-accent hover:underline"
        >
          {dict.work.viewCaseStudy}
        </Link>
      </div>
    </div>
  );
}
