interface ForgeLogoProps {
  compact?: boolean;
}

export function ForgeLogo({ compact = false }: ForgeLogoProps) {
  return (
    <div className="flex items-center gap-3 select-none">
      <svg
        viewBox="0 0 180 120"
        className="h-11 w-auto shrink-0 drop-shadow-md"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="StrengthForge Logo"
      >
        <defs>
          <linearGradient id="sfOrange" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFB347" />
            <stop offset="50%" stopColor="#F97316" />
            <stop offset="100%" stopColor="#C2410C" />
          </linearGradient>
          <linearGradient id="sfMetal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F8FAFC" />
            <stop offset="45%" stopColor="#CBD5E1" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
          <linearGradient id="sfDarkMetal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#94A3B8" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
        </defs>

        {/* Barra y discos */}
        <g stroke="#0F172A" strokeWidth="6" strokeLinejoin="round">
          <rect x="10" y="54" width="160" height="12" rx="2" fill="url(#sfMetal)" />
          <rect x="20" y="30" width="12" height="60" rx="2" fill="url(#sfMetal)" />
          <rect x="32" y="38" width="8" height="44" rx="1.5" fill="url(#sfDarkMetal)" />
          <rect x="148" y="30" width="12" height="60" rx="2" fill="url(#sfMetal)" />
          <rect x="140" y="38" width="8" height="44" rx="1.5" fill="url(#sfDarkMetal)" />
        </g>

        {/* Base del yunque */}
        <path
          d="M89 74 L72 92 L50 96 L50 106 L89 106 Z"
          fill="url(#sfMetal)"
          stroke="#0F172A"
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <path
          d="M91 74 L108 92 L130 96 L130 106 L91 106 Z"
          fill="url(#sfMetal)"
          stroke="#0F172A"
          strokeWidth="5"
          strokeLinejoin="round"
        />

        {/* Letra S limpia y simétrica en Naranja Forja */}
        <path
          d="M40 16 H86 V30 H58 V42 H86 V90 L44 62 H56 L72 72 V54 H42 V28 Z"
          fill="url(#sfOrange)"
          stroke="#0F172A"
          strokeWidth="5"
          strokeLinejoin="round"
        />

        {/* Letra F metálica */}
        <path
          d="M94 16 H142 L130 30 H108 V42 H130 L122 54 H108 V90 L94 76 Z"
          fill="url(#sfMetal)"
          stroke="#0F172A"
          strokeWidth="5"
          strokeLinejoin="round"
        />
      </svg>

      {!compact && (
        <div className="flex flex-col leading-none">
          <span className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
            Strength<span className="text-orange-500">Forge</span>
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
            Gym Tracker
          </span>
        </div>
      )}
    </div>
  );
}
