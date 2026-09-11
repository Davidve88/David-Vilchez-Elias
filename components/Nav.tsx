import Link from "next/link";
import type { Lang } from "@/lib/types";
import { getDictionary } from "@/lib/dictionary";
import LangToggle from "./LangToggle";

export default function Nav({ lang }: { lang: Lang }) {
  const dict = getDictionary(lang);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link
          href={`/${lang}`}
          className="font-display text-lg font-bold tracking-tight text-foreground transition-colors hover:text-accent"
        >
          David Vilchez Elias
        </Link>
        <nav className="flex items-center gap-6">
          <ul className="hidden items-center gap-7 text-sm font-medium text-muted sm:flex">
            <li>
              <Link href={`/${lang}#about`} className="link-underline transition-colors hover:text-foreground">
                {dict.nav.about}
              </Link>
            </li>
            <li>
              <Link href={`/${lang}/work`} className="link-underline transition-colors hover:text-foreground">
                {dict.nav.work}
              </Link>
            </li>
            <li>
              <Link href={`/${lang}#ai-projects`} className="link-underline transition-colors hover:text-foreground">
                {dict.nav.aiProjects}
              </Link>
            </li>
            <li>
              <Link
                href={`/${lang}#contact`}
                className="hex-cta btn-press inline-flex items-center bg-accent px-6 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-accent-dark"
              >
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
