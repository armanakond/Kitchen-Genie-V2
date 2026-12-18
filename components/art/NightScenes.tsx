import type { CSSProperties } from "react";
import { CompassRoseBig } from "@/components/art/Nautical";
import { FlowLines, MapGrid } from "@/components/art/MapScenes";

type P = { className?: string };
const v = (o: Record<string, string | number>) => o as unknown as CSSProperties;

/* ------------------------------------------------------------------ */
/* For students                                                        */
/* ------------------------------------------------------------------ */

function WaveDoodle({ className }: P) {
  return (
    <svg viewBox="0 0 140 110" className={className} aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 100C22 70 56 46 92 56c22 6 24 34 4 36-14 1-20-16-8-22" strokeWidth="3" />
      <path d="M4 100c20 8 60 10 132-2" strokeWidth="2" opacity=".6" />
      <path d="M30 86c10-8 22-12 34-12M60 98c14-6 30-8 46-6" strokeWidth="1.600" opacity=".6" />
    </svg>
  );
}

const ORBS = [
  { x: "14%", y: "30%", s: 190, t: 9, d: 0, live: true },
  { x: "5%", y: "52%", s: 22, t: 6, d: -3, live: false },
  { x: "87%", y: "38%", s: 180, t: 10, d: -3, live: true },
  { x: "33%", y: "84%", s: 170, t: 9, d: -2, live: true },
  { x: "64%", y: "76%", s: 150, t: 9, d: -6, live: false },
  { x: "92%", y: "85%", s: 22, t: 6, d: -2, live: false },
];

export function StudentsBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_46%,color-mix(in_srgb,var(--sea)_12%,var(--bg)),var(--bg)_78%)]" />
      <MapGrid className="text-sea/20" size={84} />

      {/* contour terrain in the corners */}
      <FlowLines className="absolute -left-8 -top-8 h-[22rem] w-[36rem] text-sea/50" seed={2} dashed />
      <FlowLines className="absolute -right-8 -top-8 h-[22rem] w-[36rem] -scale-x-100 text-sea/50" seed={5} dashed />
      <FlowLines className="absolute -bottom-10 -left-8 h-[22rem] w-[36rem] -scale-y-100 text-sea/40" seed={7} dashed />
      <FlowLines className="absolute -bottom-10 -right-8 h-[22rem] w-[36rem] -scale-100 text-sea/40" seed={9} dashed />

      <CompassRoseBig className="absolute left-[60%] top-[1%] hidden h-60 w-60 text-sea/55 md:block" />

      {/* glowing orbs */}
      {ORBS.map((o, i) => (
        <span
          key={i}
          className={`${o.live ? "lx-breathe" : ""} absolute -translate-x-1/2 -translate-y-1/2 rounded-full`}
          style={v({
            left: o.x,
            top: o.y,
            width: o.s,
            height: o.s,
            background:
              "radial-gradient(circle, color-mix(in srgb, var(--gold) 85%, transparent) 0 3%, color-mix(in srgb, var(--gold) 30%, transparent) 14%, transparent 62%)",
            "--t": `${o.t}s`,
            "--d": `${o.d}s`,
          })}
        />
      ))}

      <WaveDoodle className="absolute -left-2 bottom-[6%] hidden h-36 w-44 text-sea/50 md:block" />
      <WaveDoodle className="absolute bottom-[8%] right-[2%] hidden h-24 w-28 -scale-x-100 text-sea/45 md:block" />
      <WaveDoodle className="absolute right-[4%] top-[18%] hidden h-20 w-24 text-sea/40 md:block" />
    </div>
  );
}

/** Double gold frame with curved, notched corners. Put it inside an element with the .lx-notch class. */
export function GoldFrame() {
  const corner = (cls: string) => (
    <svg viewBox="0 0 28 28" className={`absolute h-7 w-7 ${cls}`} fill="none" stroke="var(--gold)" strokeLinecap="round" aria-hidden="true">
      <path d="M0.75 18A18 18 0 0 0 18 0.75" strokeWidth="1.500" />
      <path d="M7 24A25 25 0 0 0 24 7" strokeWidth="1" opacity=".65" />
    </svg>
  );
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <span className="absolute left-[18px] right-[18px] top-0 h-[1.5px] bg-gold" />
      <span className="absolute bottom-0 left-[18px] right-[18px] h-[1.5px] bg-gold" />
      <span className="absolute bottom-[18px] left-0 top-[18px] w-[1.5px] bg-gold" />
      <span className="absolute bottom-[18px] right-0 top-[18px] w-[1.5px] bg-gold" />

      <span className="absolute left-[24px] right-[24px] top-[7px] h-px bg-gold/65" />
      <span className="absolute bottom-[7px] left-[24px] right-[24px] h-px bg-gold/65" />
      <span className="absolute bottom-[24px] left-[7px] top-[24px] w-px bg-gold/65" />
      <span className="absolute bottom-[24px] right-[7px] top-[24px] w-px bg-gold/65" />

      {corner("left-0 top-0")}
      {corner("right-0 top-0 -scale-x-100")}
      {corner("bottom-0 left-0 -scale-y-100")}
      {corner("bottom-0 right-0 -scale-100")}
    </div>
  );
}