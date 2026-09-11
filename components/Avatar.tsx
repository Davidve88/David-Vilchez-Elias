"use client";

interface AvatarProps {
  size?: number;
  className?: string;
}

/**
 * Headshot placeholder.
 * David: drop a real photo at /public/headshot.jpg and this will render it
 * automatically once the <img> below is swapped to point at it (or simply
 * add the file — the onError fallback below already targets that path).
 */
export default function Avatar({ size = 160, className = "" }: AvatarProps) {
  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-xl border border-border bg-background-alt ${className}`}
      style={{ width: size, height: size * 1.15 }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/headshot.jpg"
        alt="David Vilchez Elias"
        width={size}
        height={size * 1.15}
        className="h-full w-full object-cover"
        onError={(e) => {
          const target = e.currentTarget;
          target.style.display = "none";
          const fallback = target.nextElementSibling as HTMLElement | null;
          if (fallback) fallback.style.display = "flex";
        }}
      />
      <div
        className="absolute inset-0 hidden items-center justify-center font-display font-bold text-accent"
        style={{ fontSize: size * 0.3 }}
      >
        DV
      </div>
    </div>
  );
}
