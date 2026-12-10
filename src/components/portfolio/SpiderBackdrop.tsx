function RadialWebSvg({ className }: { className: string }) {
  const spokes = Array.from({ length: 12 }, (_, i) => {
    const angle = (i * 30 * Math.PI) / 180;
    return {
      x2: 200 + Math.cos(angle) * 200,
      y2: 200 + Math.sin(angle) * 200,
    };
  });
  const rings = [42, 82, 126, 172];

  return (
    <svg viewBox="0 0 400 400" className={className} fill="none" aria-hidden="true">
      {spokes.map((s, idx) => (
        <line
          key={idx}
          x1="200"
          y1="200"
          x2={s.x2}
          y2={s.y2}
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="0.9"
        />
      ))}
      {rings.map((r) => (
        <circle
          key={r}
          cx="200"
          cy="200"
          r={r}
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="0.9"
          strokeDasharray="6 4"
        />
      ))}
    </svg>
  );
}

export function SpiderBackdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Subtle NYC night red & electric blue ambient lighting */}
      <div className="absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-[#E62429]/12 blur-[160px]" />
      <div className="absolute -bottom-40 -right-40 h-[540px] w-[540px] rounded-full bg-[#1677FF]/12 blur-[170px]" />

      {/* Subtle geometric spider-web patterns */}
      <RadialWebSvg className="web-animate absolute -right-28 -top-28 h-[460px] w-[460px]" />
      <RadialWebSvg className="web-animate absolute -bottom-36 -left-36 h-[420px] w-[420px]" />
    </div>
  );
}

export function NycSkylineOverlay() {
  return (
    <svg
      viewBox="0 0 1440 160"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-28 w-full opacity-55 sm:h-40"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="skylineGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(230,36,41,0.16)" />
          <stop offset="50%" stopColor="rgba(255,255,255,0.05)" />
          <stop offset="100%" stopColor="rgba(22,119,255,0.18)" />
        </linearGradient>
      </defs>
      <path
        d="M0,160 L0,122 L38,122 L38,88 L72,88 L72,115 L108,115 L108,68 L142,68 L142,102 L182,102 L182,54 L208,54 L208,32 L214,32 L214,54 L236,54 L236,112 L284,112 L284,76 L328,76 L328,124 L374,124 L374,64 L416,64 L416,108 L466,108 L466,42 L494,42 L494,20 L500,20 L500,42 L528,42 L528,116 L584,116 L584,82 L636,82 L636,120 L688,120 L688,58 L734,58 L734,98 L792,98 L792,38 L822,38 L822,12 L828,12 L828,38 L858,38 L858,108 L912,108 L912,72 L964,72 L964,124 L1022,124 L1022,52 L1068,52 L1068,104 L1124,104 L1124,66 L1178,66 L1178,114 L1234,114 L1234,46 L1278,46 L1278,94 L1342,94 L1342,74 L1396,74 L1396,118 L1440,118 L1440,160 Z"
        fill="#0d0d12"
        stroke="url(#skylineGrad)"
        strokeWidth="1"
      />
    </svg>
  );
}
