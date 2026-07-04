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
      className={`relative shrink-0 overflow-hidden rounded-full border-4 border-card bg-accent-soft shadow-sm ${className}`}
      style={{ width: size, height: size }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/headshot.jpg"
        alt="David Vilchez Elias"
        width={size}
        height={size}
        className="h-full w-full object-cover"
        onError={(e) => {
          const target = e.currentTarget;
          target.style.display = "none";
          const fallback = target.nextElementSibling as HTMLElement | null;
          if (fallback) fallback.style.display = "flex";
        }}
      />
      <div
        className="absolute inset-0 hidden items-center justify-center font-serif text-accent-dark"
        style={{ fontSize: size * 0.34 }}
      >
        DV
      </div>
    </div>
  );
}
