import Link from "next/link";
import { notFound } from "next/navigation";
import { isValidLang, languages, getDictionary } from "@/lib/dictionary";
import { getFeaturedCaseStudies, aiProjects } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";
import Section from "@/components/Section";
import CaseStudyCard from "@/components/CaseStudyCard";
import AIProjectCard from "@/components/AIProjectCard";
import ContactForm from "@/components/ContactForm";
import Avatar from "@/components/Avatar";
import Reveal from "@/components/Reveal";
import type { Lang } from "@/lib/types";

export function generateStaticParams() {
  return languages.map((lang) => ({ lang }));
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  if (!isValidLang(rawLang)) notFound();
  const lang: Lang = rawLang;

  const dict = getDictionary(lang);
  const featured = getFeaturedCaseStudies();

  return (
    <>
      {/* Hero */}
      <Section className="relative overflow-hidden pb-16 pt-16 sm:pt-24">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent-soft/60 blur-3xl sm:h-96 sm:w-96"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-32 left-1/3 h-64 w-64 rounded-full bg-teal-soft/50 blur-3xl"
        />
        <div className="relative max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            {dict.hero.eyebrow}
          </p>
          <h1 className="mb-6 font-serif text-5xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            {dict.hero.headline}
          </h1>
          <p className="mb-10 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
            {dict.hero.subheadline}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href={`/${lang}#contact`}
              className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-accent-dark hover:shadow-lg"
            >
              {dict.hero.ctaFullTime}
            </Link>
            <Link
              href={`/${lang}#contact`}
              className="inline-flex items-center justify-center rounded-full border-2 border-accent px-6 py-3 text-sm font-semibold text-accent-dark transition-all hover:-translate-y-0.5 hover:bg-accent-soft"
            >
              {dict.hero.ctaConsulting}
            </Link>
          </div>
        </div>
      </Section>

      {/* About — ink color-blocked band */}
      <Section id="about" tone="ink">
        <Reveal className="flex flex-col items-start gap-10 sm:flex-row sm:items-center">
          <Avatar size={140} className="ring-4 ring-background/10" />
          <div>
            <h2 className="mb-4 font-serif text-3xl font-semibold text-background sm:text-4xl">
              {dict.about.heading}
            </h2>
            <p className="mb-3 max-w-2xl text-base leading-relaxed text-background/85">
              {siteConfig.bio[lang]}
            </p>
            <p className="text-sm text-background/60">{dict.about.cvNote}</p>
          </div>
        </Reveal>
      </Section>

      {/* Featured Work */}
      <Section id="work">
        <Reveal className="mb-10 flex flex-col gap-2" as="div">
          <h2 className="font-serif text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
            {dict.work.heading}
          </h2>
          <p className="text-muted">{dict.work.subheading}</p>
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((cs, i) => (
            <Reveal key={cs.slug} delay={i * 80} className={i === 0 ? "sm:col-span-2" : ""}>
              <CaseStudyCard caseStudy={cs} lang={lang} featuredLarge={i === 0} />
            </Reveal>
          ))}
        </div>
        <div className="mt-10">
          <Link
            href={`/${lang}/work`}
            className="link-underline inline-flex items-center gap-1.5 text-sm font-semibold text-accent"
          >
            {dict.work.viewAll} <span aria-hidden>&rarr;</span>
          </Link>
        </div>
      </Section>

      {/* AI Projects — teal-tinted band */}
      <Section id="ai-projects" tone="teal">
        <Reveal className="mb-10 flex flex-col gap-2">
          <h2 className="font-serif text-3xl font-semibold leading-tight text-background sm:text-4xl">
            {dict.ai.heading}
          </h2>
          <p className="text-background/75">{dict.ai.subheading}</p>
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2">
          {aiProjects.map((project, i) => (
            <Reveal key={project.slug} delay={i * 80}>
              <AIProjectCard project={project} lang={lang} />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact">
        <div className="grid gap-12 sm:grid-cols-2">
          <Reveal>
            <h2 className="mb-4 font-serif text-3xl font-semibold text-foreground sm:text-4xl">
              {dict.contact.heading}
            </h2>
            <p className="mb-6 max-w-md text-muted">{dict.contact.subheading}</p>
            <p className="mb-2 text-sm font-semibold text-foreground">
              {dict.contact.orReach}
            </p>
            <div className="flex flex-col gap-2 text-sm">
              <a
                href={`mailto:${siteConfig.email}`}
                className="link-underline inline-flex w-fit items-center gap-1.5 text-accent"
              >
                {dict.contact.mailto} &rarr;
              </a>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline inline-flex w-fit items-center gap-1.5 text-accent"
              >
                {dict.contact.linkedin} &rarr;
              </a>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <ContactForm lang={lang} />
          </Reveal>
        </div>
      </Section>
    </>
  );
}
