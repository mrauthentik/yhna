import type { ReactNode } from "react";

export function EyebrowPill({
  children,
  icon = "sun",
  className = "",
}: {
  children: ReactNode;
  icon?: "sun" | "heart" | "spark" | "compass" | "feather" | "user" | "mail";
  className?: string;
}) {
  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full bg-ink/[0.06] px-3.5 py-1.5 text-[11.5px] font-medium tracking-[0.03em] text-ink/80 ${className}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-3.5 w-3.5 shrink-0 text-gold-deep"
      >
        {icon === "sun" && (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2" />
            <path d="M12 20v2" />
            <path d="m4.93 4.93 1.41 1.41" />
            <path d="m17.66 17.66 1.41 1.41" />
            <path d="M2 12h2" />
            <path d="M20 12h2" />
            <path d="m6.34 17.66-1.41 1.41" />
            <path d="m19.07 4.93-1.41 1.41" />
          </>
        )}
        {icon === "heart" && (
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        )}
        {icon === "spark" && (
          <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" />
        )}
        {icon === "compass" && (
          <>
            <circle cx="12" cy="12" r="10" />
            <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
          </>
        )}
        {icon === "feather" && (
          <>
            <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z" />
            <line x1="16" x2="2" y1="8" y2="22" />
            <line x1="17.5" x2="9" y1="15" y2="15" />
          </>
        )}
        {icon === "user" && (
          <>
            <circle cx="12" cy="8" r="4" />
            <path d="M5 20a7 7 0 0 1 14 0" />
          </>
        )}
        {icon === "mail" && (
          <>
            <rect width="20" height="16" x="2" y="4" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </>
        )}
      </svg>
      <span>{children}</span>
    </div>
  );
}

export function HighlightPill({
  children,
  tone = "sky",
  className = "",
  hero = false,
}: {
  children: ReactNode;
  tone?: "sky" | "gold";
  className?: string;
  hero?: boolean;
}) {
  const toneClass = tone === "sky" ? "bg-sky/35" : "bg-gold/25";
  return (
    <span
      {...(hero ? { "data-hero-pill": "" } : { "data-pill": "" })}
      className={`inline-flex items-center rounded-full px-3.5 pb-[0.13em] pt-[0.04em] leading-[1.02] sm:px-4 ${toneClass} ${className}`}
    >
      {children}
    </span>
  );
}

export function BrushUnderline({
  children,
  tone = "gold",
  className = "",
  hero = false,
}: {
  children: ReactNode;
  tone?: "gold" | "sky";
  className?: string;
  hero?: boolean;
}) {
  const toneClass = tone === "gold" ? "text-gold" : "text-sky-deep";
  return (
    <span className={`relative inline-block ${className}`}>
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 220 22"
        fill="none"
        preserveAspectRatio="none"
        {...(hero ? { "data-hero-draw": "" } : { "data-draw": "" })}
        className={`pointer-events-none absolute -bottom-1.5 left-0 h-[13px] w-full sm:-bottom-2 sm:h-[16px] ${toneClass}`}
      >
        <path
          d="M3 10.5C46 5.5 148 3.8 217 8.5"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M14 16.2C64 12.2 152 11.4 205 14.4"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          opacity="0.72"
        />
      </svg>
    </span>
  );
}

export function ArrowIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M4 10h12" />
      <path d="m11 5 5 5-5 5" />
    </svg>
  );
}
