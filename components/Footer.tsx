import type { Lang } from "@/lib/types";
import { getDictionary } from "@/lib/dictionary";
import { siteConfig } from "@/lib/site-config";

export default function Footer({ lang }: { lang: Lang }) {
  const dict = getDictionary(lang);
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto w-full border-t border-border bg-background-alt text-muted">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-10 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p>
          &copy; {year} {siteConfig.name}. {dict.footer.rights}
        </p>
        <div className="flex items-center gap-5">
          <a
            href={`mailto:${siteConfig.email}`}
            className="link-underline transition-colors hover:text-accent"
          >
            {siteConfig.email}
          </a>
          <a
            href={siteConfig.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline transition-colors hover:text-accent"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
