export function PaperWaveTop({
  fill = "#ffffff",
  accent = "#d9383a",
  className = "",
}: {
  fill?: string;
  accent?: string;
  className?: string;
}) {
  return (
    <div className={`pointer-events-none w-full overflow-hidden leading-none ${className}`}>
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="h-20 w-full sm:h-28 md:h-36"
        aria-hidden="true"
      >
        <defs>
          <filter id="paperShadowTop" x="-10%" y="-20%" width="120%" height="150%">
            <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#2b0305" floodOpacity="0.28" />
          </filter>
        </defs>
        <path
          d="M0,48 C220,130 430,-10 720,64 C1010,138 1220,22 1440,80 L1440,160 L0,160 Z"
          fill={accent}
          opacity="0.28"
        />
        <path
          d="M0,92 C280,10 540,148 840,74 C1090,12 1280,105 1440,56 L1440,160 L0,160 Z"
          fill={fill}
          filter="url(#paperShadowTop)"
        />
      </svg>
    </div>
  );
}

export function PaperWaveBottom({
  fill = "#9e1316",
  accent = "#f5d0d0",
  className = "",
}: {
  fill?: string;
  accent?: string;
  className?: string;
}) {
  return (
    <div className={`pointer-events-none w-full overflow-hidden leading-none ${className}`}>
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="h-20 w-full sm:h-28 md:h-36"
        aria-hidden="true"
      >
        <defs>
          <filter id="paperShadowBottom" x="-10%" y="-20%" width="120%" height="150%">
            <feDropShadow dx="0" dy="-8" stdDeviation="10" floodColor="#1f0204" floodOpacity="0.25" />
          </filter>
        </defs>
        <path
          d="M0,74 C290,148 560,12 860,86 C1130,152 1290,42 1440,94 L1440,160 L0,160 Z"
          fill={accent}
          opacity="0.35"
        />
        <path
          d="M0,104 C260,34 520,142 820,66 C1080,0 1280,118 1440,72 L1440,160 L0,160 Z"
          fill={fill}
          filter="url(#paperShadowBottom)"
        />
      </svg>
    </div>
  );
}
