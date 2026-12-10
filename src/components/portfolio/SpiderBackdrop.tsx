import { motion, useScroll, useTransform } from "motion/react";

function RadialWebSvg({ className }: { className: string }) {
  const spokes = Array.from({ length: 14 }, (_, i) => {
    const angle = (i * (360 / 14) * Math.PI) / 180;
    return {
      x2: 220 + Math.cos(angle) * 220,
      y2: 220 + Math.sin(angle) * 220,
    };
  });
  const rings = [46, 92, 140, 190];

  return (
    <svg viewBox="0 0 440 440" className={className} fill="none" aria-hidden="true">
      {spokes.map((s, idx) => (
        <line
          key={idx}
          x1="220"
          y1="220"
          x2={s.x2}
          y2={s.y2}
          stroke="rgba(17,17,19,0.22)"
          strokeWidth="1.2"
        />
      ))}
      {rings.map((r) => (
        <circle
          key={r}
          cx="220"
          cy="220"
          r={r}
          stroke="rgba(17,17,19,0.18)"
          strokeWidth="1.1"
        />
      ))}
    </svg>
  );
}

export function SpiderBackdrop() {
  const { scrollYProgress } = useScroll();
  const rotateSlow = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const rotateFast = useTransform(scrollYProgress, [0, 1], [0, -72]);
  const shiftSlowY = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const shiftFastY = useTransform(scrollYProgress, [0, 1], [0, -110]);

  return (
    <div className="crosshatch-bg pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Far parallax web layer */}
      <motion.div
        style={{ rotate: rotateSlow, y: shiftSlowY }}
        className="will-change-transform absolute -right-28 -top-28 h-[500px] w-[500px]"
      >
        <RadialWebSvg className="web-animate h-full w-full" />
      </motion.div>

      {/* Mid-ground faster parallax web layer */}
      <motion.div
        style={{ rotate: rotateFast, y: shiftFastY }}
        className="will-change-transform absolute -bottom-32 -left-32 h-[440px] w-[440px]"
      >
        <RadialWebSvg className="web-animate h-full w-full" />
      </motion.div>
    </div>
  );
}

export function NycSkylineOverlay() {
  const { scrollY } = useScroll();
  const skylineY = useTransform(scrollY, [0, 700], [0, 65]);
  const skylineScale = useTransform(scrollY, [0, 700], [1, 1.06]);

  return (
    <motion.svg
      style={{ y: skylineY, scale: skylineScale }}
      viewBox="0 0 1440 160"
      preserveAspectRatio="none"
      className="will-change-transform pointer-events-none absolute inset-x-0 bottom-0 z-0 h-28 w-full sm:h-40"
      aria-hidden="true"
    >
      <path
        d="M0,160 L0,118 L36,118 L36,84 L74,84 L74,110 L110,110 L110,64 L148,64 L148,98 L186,98 L186,48 L212,48 L212,24 L218,24 L218,48 L244,48 L244,108 L292,108 L292,72 L338,72 L338,118 L384,118 L384,58 L428,58 L428,104 L478,104 L478,38 L506,38 L506,16 L512,16 L512,38 L540,38 L540,112 L596,112 L596,76 L648,76 L648,116 L700,116 L700,52 L748,52 L748,94 L806,94 L806,34 L836,34 L836,8 L842,8 L842,34 L872,34 L872,104 L926,104 L926,68 L978,68 L978,120 L1036,120 L1036,48 L1082,48 L1082,100 L1138,100 L1138,60 L1192,60 L1192,110 L1248,110 L1248,42 L1292,42 L1292,90 L1356,90 L1356,70 L1404,70 L1404,114 L1440,114 L1440,160 Z"
        fill="#111113"
      />
    </motion.svg>
  );
}
