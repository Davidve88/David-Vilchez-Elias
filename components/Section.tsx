import type { ReactNode } from "react";

interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  alt?: boolean;
  tone?: "default" | "alt" | "ink" | "teal";
}

const toneClasses: Record<string, string> = {
  default: "",
  alt: "bg-background-alt",
  ink: "bg-ink text-background",
  teal: "bg-teal text-background",
};

export default function Section({
  id,
  children,
  className = "",
  alt = false,
  tone,
}: SectionProps) {
  const resolvedTone = tone ?? (alt ? "alt" : "default");

  return (
    <section
      id={id}
      className={`w-full ${toneClasses[resolvedTone]} ${className}`}
    >
      <div className="mx-auto max-w-5xl px-6 py-20 sm:py-28">{children}</div>
    </section>
  );
}
