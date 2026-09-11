import Link from "next/link";
import { notFound } from "next/navigation";
import { isValidLang, languages, getDictionary } from "@/lib/dictionary";
import { aiProjects, getAIProjectBySlug } from "@/lib/content";
import Section from "@/components/Section";
import Reveal from "@/components/Reveal";
import type { Lang } from "@/lib/types";

export function generateStaticParams() {
  return languages.flatMap((lang) =>
    aiProjects.map((project) => ({ lang, slug: project.slug }))
  );
}

export default async function AIProjectPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang: rawLang, slug } = await params;
  if (!isValidLang(rawLang)) notFound();
  const lang: Lang = rawLang;
  const dict = getDictionary(lang);

  const project = getAIProjectBySlug(slug);
  if (!project) notFound();

  return (
    <Section className="pt-14">
      <Link
        href={`/${lang}#ai-projects`}
        className="link-underline mb-8 inline-flex items-center gap-1.5 text-sm font-semibold text-accent"
      >
        <span aria-hidden>&larr;</span> {dict.ai.backToHome}
      </Link>

      <Reveal>
        <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-teal-dark">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-teal" aria-hidden />
          {project.builtWith[lang]}
        </p>

        <h1 className="mb-4 font-serif text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl">
          {project.title[lang]}
        </h1>

        <p className="mb-10 max-w-2xl text-lg text-muted">{project.tagline[lang]}</p>

        <div className="mb-10 flex flex-wrap items-center gap-3">
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-teal px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-teal-dark hover:shadow-lg"
          >
            {dict.ai.launchTool} <span aria-hidden>&rarr;</span>
          </a>
          {lang === "es" && (
            <span className="text-sm font-medium text-muted">{dict.ai.englishTool}</span>
          )}
        </div>
      </Reveal>

      <div className="flex flex-col gap-10">
        <Reveal>
          <h2 className="mb-3 font-serif text-2xl font-semibold text-foreground">
            {dict.ai.problem}
          </h2>
          <p className="max-w-3xl text-base leading-relaxed text-foreground/85">
            {project.problem[lang]}
          </p>
        </Reveal>
        <Reveal delay={60}>
          <h2 className="mb-3 font-serif text-2xl font-semibold text-foreground">
            {dict.ai.whoFor}
          </h2>
          <p className="max-w-3xl text-base leading-relaxed text-foreground/85">
            {project.whoFor[lang]}
          </p>
        </Reveal>
        <Reveal delay={120}>
          <h2 className="mb-3 font-serif text-2xl font-semibold text-foreground">
            {dict.ai.howItWorks}
          </h2>
          <p className="max-w-3xl text-base leading-relaxed text-foreground/85">
            {project.howItWorks[lang]}
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
