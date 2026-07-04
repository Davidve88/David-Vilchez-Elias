"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Lang } from "@/lib/types";

export default function LangToggle({ lang }: { lang: Lang }) {
  const pathname = usePathname();

  function pathFor(target: Lang) {
    if (!pathname) return `/${target}`;
    const segments = pathname.split("/");
    segments[1] = target;
    return segments.join("/") || `/${target}`;
  }

  return (
    <div className="flex items-center overflow-hidden rounded-full border border-border text-xs font-medium">
      <Link
        href={pathFor("en")}
        className={`px-2.5 py-1.5 transition-colors ${
          lang === "en" ? "bg-accent text-white" : "text-muted hover:text-foreground"
        }`}
      >
        EN
      </Link>
      <Link
        href={pathFor("es")}
        className={`px-2.5 py-1.5 transition-colors ${
          lang === "es" ? "bg-accent text-white" : "text-muted hover:text-foreground"
        }`}
      >
        ES
      </Link>
    </div>
  );
}
