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
      <Section className="dot-grid relative overflow-hidden pb-16 pt-16 sm:pt-24">
        <div className="relative max-w-3xl">
          <p
            className="hero-enter mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent"
            style={{ animationDelay: "0ms" }}
          >
            {dict.hero.eyebrow}
          </p>
          <h1
            className="hero-enter mb-6 font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl"
            style={{ animationDelay: "60ms" }}
          >
            {dict.hero.headline}
          </h1>
          <p
            className="hero-enter mb-10 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl"
            style={{ animationDelay: "140ms" }}
          >
            {dict.hero.subheadline}
          </p>
          <div
            className="hero-enter flex flex-col gap-3 sm:flex-row"
            style={{ animationDelay: "220ms" }}
          >
            <Link
              href={`/${lang}#contact`}
              className="btn-press inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-bold text-ink hover:bg-accent-dark"
            >
              {dict.hero.ctaFullTime}
            </Link>
            <Link
              href={`/${lang}#contact`}
              className="btn-press inline-flex items-center justify-center rounded-full border-2 border-accent px-6 py-3 text-sm font-semibold text-accent hover:bg-accent-soft"
            >
              {dict.hero.ctaConsulting}
            </Link>
          </div>
        </div>
      </Section>

      {/* About */}
      <Section id="about" tone="alt">
        <div className="flex flex-col items-start gap-10 sm:flex-row sm:items-center">
          <Avatar size={140} />
          <div>
            <h2 className="mb-4 font-display text-3xl font-bold text-foreground sm:text-4xl">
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
          <h2 className="font-display text-3xl font-bold leading-tight text-foreground sm:text-4xl">
            {dict.work.heading}
          </h2>
          <p className="text-muted">{dict.work.subheading}</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((cs, i) => (
            <div key={cs.slug} className={i === 0 ? "sm:col-span-2" : ""}>
              <CaseStudyCard caseStudy={cs} lang={lang} featuredLarge={i === 0} />
            </div>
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

      {/* AI Projects */}
      <Section id="ai-projects" tone="alt" className="dot-grid">
        <div className="mb-10 flex flex-col gap-2">
          <h2 className="font-display text-3xl font-bold leading-tight text-foreground sm:text-4xl">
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
            <h2 className="mb-4 font-display text-3xl font-bold text-foreground sm:text-4xl">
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
          </div>
          <div>
            <ContactForm lang={lang} />
          </div>
        </div>
      </Section>
    </>
  );
}
