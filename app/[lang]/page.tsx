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
      <Section className="pb-14 pt-16 sm:pt-24">
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-accent">
            {dict.hero.eyebrow}
          </p>
          <h1 className="mb-6 font-serif text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">
            {dict.hero.headline}
          </h1>
          <p className="mb-10 max-w-2xl text-lg leading-relaxed text-muted">
            {dict.hero.subheadline}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href={`/${lang}#contact`}
              className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-dark"
            >
              {dict.hero.ctaFullTime}
            </Link>
            <Link
              href={`/${lang}#contact`}
              className="inline-flex items-center justify-center rounded-full border border-accent px-6 py-3 text-sm font-medium text-accent-dark transition-colors hover:bg-accent-soft"
            >
              {dict.hero.ctaConsulting}
            </Link>
          </div>
        </div>
      </Section>

      {/* About */}
      <Section id="about" alt>
        <div className="flex flex-col items-start gap-10 sm:flex-row">
          <Avatar size={140} />
          <div>
            <h2 className="mb-4 font-serif text-2xl font-semibold text-foreground sm:text-3xl">
              {dict.about.heading}
            </h2>
            <p className="mb-3 max-w-2xl text-base leading-relaxed text-foreground/85">
              {siteConfig.bio[lang]}
            </p>
            <p className="text-sm text-muted">{dict.about.cvNote}</p>
          </div>
        </div>
      </Section>

      {/* Featured Work */}
      <Section id="work">
        <div className="mb-10 flex flex-col gap-2">
          <h2 className="font-serif text-2xl font-semibold text-foreground sm:text-3xl">
            {dict.work.heading}
          </h2>
          <p className="text-muted">{dict.work.subheading}</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((cs) => (
            <CaseStudyCard key={cs.slug} caseStudy={cs} lang={lang} />
          ))}
        </div>
        <div className="mt-10">
          <Link
            href={`/${lang}/work`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
          >
            {dict.work.viewAll} <span aria-hidden>&rarr;</span>
          </Link>
        </div>
      </Section>

      {/* AI Projects */}
      <Section id="ai-projects" alt>
        <div className="mb-10 flex flex-col gap-2">
          <h2 className="font-serif text-2xl font-semibold text-foreground sm:text-3xl">
            {dict.ai.heading}
          </h2>
          <p className="text-muted">{dict.ai.subheading}</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {aiProjects.map((project) => (
            <AIProjectCard key={project.slug} project={project} lang={lang} />
          ))}
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact">
        <div className="grid gap-12 sm:grid-cols-2">
          <div>
            <h2 className="mb-4 font-serif text-2xl font-semibold text-foreground sm:text-3xl">
              {dict.contact.heading}
            </h2>
            <p className="mb-6 max-w-md text-muted">{dict.contact.subheading}</p>
            <p className="mb-2 text-sm font-medium text-foreground">
              {dict.contact.orReach}
            </p>
            <div className="flex flex-col gap-2 text-sm">
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-1.5 text-accent hover:underline"
              >
                {dict.contact.mailto} &rarr;
              </a>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-accent hover:underline"
              >
                {dict.contact.linkedin} &rarr;
              </a>
            </div>
          </div>
          <ContactForm lang={lang} />
        </div>
      </Section>
    </>
  );
}
