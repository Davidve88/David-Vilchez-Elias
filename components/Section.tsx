import type { ReactNode } from "react";

interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  alt?: boolean;
}

export default function Section({ id, children, className = "", alt = false }: SectionProps) {
  return (
    <section
      id={id}
      className={`w-full ${alt ? "bg-background-alt" : ""} ${className}`}
    >
      <div className="mx-auto max-w-5xl px-6 py-20 sm:py-28">{children}</div>
    </section>
  );
}
