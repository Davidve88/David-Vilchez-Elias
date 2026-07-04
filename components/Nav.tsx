import Link from "next/link";
import type { Lang } from "@/lib/types";
import { getDictionary } from "@/lib/dictionary";
import LangToggle from "./LangToggle";

export default function Nav({ lang }: { lang: Lang }) {
  const dict = getDictionary(lang);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link
          href={`/${lang}`}
          className="font-serif text-lg font-semibold tracking-tight text-foreground"
        >
          David Vilchez Elias
        </Link>
        <nav className="flex items-center gap-6">
          <ul className="hidden items-center gap-6 text-sm text-muted sm:flex">
            <li>
              <Link href={`/${lang}#about`} className="hover:text-accent">
                {dict.nav.about}
              </Link>
            </li>
            <li>
              <Link href={`/${lang}/work`} className="hover:text-accent">
                {dict.nav.work}
              </Link>
            </li>
            <li>
              <Link href={`/${lang}#ai-projects`} className="hover:text-accent">
                {dict.nav.aiProjects}
              </Link>
            </li>
            <li>
              <Link href={`/${lang}#contact`} className="hover:text-accent">
                {dict.nav.contact}
              </Link>
            </li>
          </ul>
          <LangToggle lang={lang} />
        </nav>
      </div>
    </header>
  );
}
