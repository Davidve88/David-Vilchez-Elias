import { notFound } from "next/navigation";
import { isValidLang, languages, getDictionary } from "@/lib/dictionary";
import { caseStudies } from "@/lib/content";
import Section from "@/components/Section";
import WorkArchive from "@/components/WorkArchive";
import type { Lang } from "@/lib/types";

export function generateStaticParams() {
  return languages.map((lang) => ({ lang }));
}

export default async function WorkPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  if (!isValidLang(rawLang)) notFound();
  const lang: Lang = rawLang;
  const dict = getDictionary(lang);

  return (
    <Section className="pt-14">
      <div className="mb-10 flex flex-col gap-2">
        <h1 className="font-display text-4xl font-extrabold leading-tight text-foreground sm:text-5xl">
          {dict.work.archiveHeading}
        </h1>
        <p className="text-muted">{dict.work.archiveSubheading}</p>
      </div>
      <WorkArchive lang={lang} caseStudies={caseStudies} />
    </Section>
  );
}
