export function PaperWaveTop({
  fill = "#f5f5f7",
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
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
        className="h-24 w-full sm:h-32 md:h-40"
        aria-hidden="true"
      >
        <defs>
          <filter id="paperShadowTop" x="-10%" y="-25%" width="120%" height="160%">
            <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#2b0305" floodOpacity="0.32" />
          </filter>
        </defs>
        <path
          d="M0,54 C240,145 460,-15 740,70 C1020,150 1240,20 1440,86 L1440,180 L0,180 Z"
          fill={accent}
          opacity="0.24"
        />
        <path
          d="M0,104 C280,14 540,158 840,78 C1100,8 1280,114 1440,58 L1440,180 L0,180 Z"
          fill={fill}
          filter="url(#paperShadowTop)"
        />
      </svg>
    </div>
  );
}

export function PaperWaveBottom({
  fill = "#b91c1f",
  accent = "#ffffff",
  className = "",
}: {
  fill?: string;
  accent?: string;
  className?: string;
}) {
  return (
    <div className={`pointer-events-none w-full overflow-hidden leading-none ${className}`}>
      <svg
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
        className="h-24 w-full sm:h-32 md:h-40"
        aria-hidden="true"
      >
        <defs>
          <filter id="paperShadowBottom" x="-10%" y="-25%" width="120%" height="160%">
            <feDropShadow dx="0" dy="-10" stdDeviation="12" floodColor="#1f0204" floodOpacity="0.28" />
          </filter>
        </defs>
        <path
          d="M0,66 C260,156 540,8 840,88 C1120,160 1290,34 1440,94 L1440,180 L0,180 Z"
          fill={accent}
          opacity="0.7"
          filter="url(#paperShadowBottom)"
        />
        <path
          d="M0,112 C260,36 530,148 830,70 C1090,4 1280,124 1440,76 L1440,180 L0,180 Z"
          fill={fill}
          filter="url(#paperShadowBottom)"
        />
      </svg>
    </div>
  );
}

export function CarvedRedBlob({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative mx-auto my-10 max-w-4xl">
      <svg
        viewBox="0 0 900 210"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -inset-4 h-[calc(100%+2rem)] w-[calc(100%+2rem)]"
        aria-hidden="true"
      >
        <defs>
          <filter id="blobCutoutShadow" x="-10%" y="-15%" width="120%" height="140%">
            <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#5b0709" floodOpacity="0.32" />
          </filter>
          <linearGradient id="blobRedGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e54845" />
            <stop offset="55%" stopColor="#c42023" />
            <stop offset="100%" stopColor="#8d1013" />
          </linearGradient>
        </defs>
        <path
          d="M44,98 C30,36 135,14 275,26 C410,38 515,8 665,24 C815,40 878,66 862,126 C846,184 745,196 600,182 C460,168 355,204 205,184 C75,166 56,144 44,98 Z"
          fill="#ffffff"
          filter="url(#blobCutoutShadow)"
        />
        <path
          d="M64,100 C52,48 148,28 280,40 C412,52 518,22 660,38 C798,52 852,76 838,124 C824,172 732,182 595,168 C462,154 360,188 214,170 C94,154 74,136 64,100 Z"
          fill="url(#blobRedGrad)"
        />
      </svg>
      <div className="relative z-10 px-6 py-9 text-white sm:px-12 sm:py-11">{children}</div>
    </div>
  );
}
