/**
 * Pind & Tandoor — Minimal clay tandoor oven emblem + horizontal lockup.
 * Forest Green (#193B32) and Punjabi Mustard (#D8AC55).
 */
export function TandoorMark({ className = "size-10", variant = "light" }) {
  const stroke = variant === "light" ? "#D8AC55" : "#193B32";
  const accent = "#D8AC55";
  const bg = variant === "light" ? "rgba(216,172,85,0.12)" : "#193B32";

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle rounded tile frame */}
      <rect x="3" y="3" width="58" height="58" rx="16" fill={bg} stroke={stroke} strokeWidth="1.5" strokeOpacity={variant === "light" ? "0.45" : "0.18"} />

      {/* Minimal wheat stalk sprigs (left & right) */}
      <path
        d="M14 44 C12 36 13 28 17 22 M13.5 37 L10.5 34.5 M14 31.5 L11.5 29 M14.8 36.5 L17.5 34.5 M15.5 31 L18 29"
        stroke={accent}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.85"
      />
      <path
        d="M50 44 C52 36 51 28 47 22 M50.5 37 L53.5 34.5 M50 31.5 L52.5 29 M49.2 36.5 L46.5 34.5 M48.5 31 L46 29"
        stroke={accent}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.85"
      />

      {/* Clay tandoor oven body */}
      <path
        d="M21.5 46 L23.8 25.5 C24.2 22.8 27 21 32 21 C37 21 39.8 22.8 40.2 25.5 L42.5 46 Z"
        stroke={accent}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Oven mouth rim */}
      <ellipse cx="32" cy="22.8" rx="6.8" ry="2.2" fill={variant === "light" ? "#193B32" : "#193B32"} stroke={accent} strokeWidth="2" />
      {/* Inner ember flame */}
      <path
        d="M32 42 C28.2 42 26.8 38.8 28.2 35.6 C29 33.8 30.6 33.2 31.3 31.2 C33 32.8 35.1 34.6 35.5 37.3 C35.9 39.8 34.4 42 32 42 Z"
        fill={accent}
      />
      {/* Ground line */}
      <line x1="16" y1="47.5" x2="48" y2="47.5" stroke={accent} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function BrandLogo({ variant = "light", showTagline = true, size = "md" }) {
  const titleColor = variant === "light" ? "text-cream" : "text-forest";
  const tagColor = variant === "light" ? "text-mustard" : "text-terracotta";
  const markSize = size === "lg" ? "size-12" : "size-10";
  const titleSize = size === "lg" ? "text-2xl sm:text-[1.7rem]" : "text-xl sm:text-2xl";

  return (
    <span className="inline-flex items-center gap-3">
      <TandoorMark className={`${markSize} shrink-0`} variant={variant} />
      <span className="flex flex-col leading-none">
        <span className={`font-display ${titleSize} font-bold tracking-tight ${titleColor}`}>
          Pind <span className="text-mustard">&amp;</span> Tandoor
        </span>
        {showTagline && (
          <span className={`mt-1 font-sans text-[10px] font-semibold uppercase tracking-[0.22em] ${tagColor}`}>
            The Soul of Punjab
          </span>
        )}
      </span>
    </span>
  );
}
