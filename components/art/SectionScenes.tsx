import type { ComponentType, CSSProperties } from "react";
import {
  Bowl,
  Carrot,
  Chilli,
  Coin,
  CuttingBoard,
  Garlic,
  Knife,
  Lemon,
  LampLogo,
  Mushroom,
  Pan,
  PepperGrinder,
  Pot,
  SaltShaker,
  Sparkle,
  TinCan,
  Tomato,
  WoodenSpoon,
} from "@/components/art/Art";

type Icon = ComponentType<{ className?: string }>;
export type FloatItem = {
  Icon: Icon;
  left: string;
  size: number;
  delay: number;
  dur: number;
  drift: number;
};

/* Drawn things drifting up the section (uses the same .float-item animation as FloatField) */
export function FloatIcons({ items, className = "" }: { items: FloatItem[]; className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${className}`}>
      {items.map((it, i) => (
        <span
          key={i}
          className="float-item"
          style={
            {
              left: it.left,
              bottom: "-3.5rem",
              width: it.size,
              height: it.size,
              "--t": `${it.dur}s`,
              "--d": `${it.delay}s`,
              "--x": `${it.drift}px`,
            } as CSSProperties
          }
        >
          <it.Icon className="h-full w-full" />
        </span>
      ))}
    </div>
  );
}

function Wisps({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 60"
      className={className}
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
    >
      <path className="animate-steam" d="M12 56c-6-7 6-11 0-20" />
      <path className="animate-steam" style={{ animationDelay: "-1.1s" }} d="M20 52c-6-7 6-11 0-20" />
      <path className="animate-steam" style={{ animationDelay: "-2.2s" }} d="M28 56c-6-7 6-11 0-20" />
    </svg>
  );
}

/* How it works: a kitchen counter with a steaming pot and pan */
export function CounterScene({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 bottom-0 z-0 h-28 ${className}`}>
      <div className="absolute inset-x-0 bottom-0 h-4 border-t-4 border-line bg-[color-mix(in_srgb,#c68642_38%,var(--card))]" />

      <div className="absolute bottom-4 left-[9%]">
        <Wisps className="absolute -top-12 left-1/2 h-14 w-9 -translate-x-1/2 text-ink/25" />
        <Pot className="h-16 w-16" />
      </div>

      <div className="absolute bottom-4 left-[24%]">
        <Wisps className="absolute -top-12 left-1/3 h-14 w-9 -translate-x-1/2 text-ink/25" />
        <span className="animate-lantern absolute -top-1 left-2 h-1.5 w-1.5 rounded-full bg-gold" />
        <span className="animate-lantern absolute -top-3 left-9 h-1 w-1 rounded-full bg-gold" style={{ animationDelay: "-1s" }} />
        <span className="animate-lantern absolute top-0 left-14 h-1.5 w-1.5 rounded-full bg-gold" style={{ animationDelay: "-2s" }} />
        <Pan className="h-16 w-16" />
      </div>

      <SaltShaker className="absolute bottom-4 left-[44%] h-12 w-12" />
      <PepperGrinder className="absolute bottom-4 left-[49%] h-12 w-12" />
      <CuttingBoard className="absolute bottom-4 left-[60%] h-14 w-14" />
      <Knife className="absolute bottom-4 left-[67%] h-14 w-14" />
      <TinCan className="absolute bottom-4 left-[79%] h-12 w-12" />
      <WoodenSpoon className="absolute bottom-4 left-[86%] h-14 w-14" />
    </div>
  );
}

/* For students: a pantry shelf */
export function PantryShelf({ className = "" }: { className?: string }) {
  const things: [Icon, string][] = [
    [TinCan, "8%"],
    [Garlic, "18%"],
    [Tomato, "29%"],
    [Bowl, "41%"],
    [Chilli, "53%"],
    [Lemon, "64%"],
    [Carrot, "75%"],
    [Mushroom, "86%"],
  ];
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 bottom-0 z-0 h-24 ${className}`}>
      <div className="absolute inset-x-0 bottom-0 h-3 border-t-4 border-line bg-[color-mix(in_srgb,#c68642_45%,var(--bg))]" />
      {things.map(([I, left], i) => (
        <span key={i} className="absolute bottom-3" style={{ left }}>
          <I className="h-12 w-12" />
        </span>
      ))}
    </div>
  );
}

/* Questions: a genie lamp with a plume of smoke and twinkling stars */
export function GenieScene({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute bottom-6 left-[4%] z-0 h-48 w-40 ${className}`}>
      <Sparkle className="animate-lantern absolute left-2 top-6 h-5 w-5" />
      <Sparkle className="animate-lantern absolute right-3 top-14 h-4 w-4" />
      <Sparkle className="animate-lantern absolute left-16 top-0 h-3 w-3" />
      <Wisps className="absolute bottom-20 left-8 h-16 w-10 text-ink/25" />
      <Wisps className="absolute bottom-32 left-10 h-16 w-10 text-ink/20" />
      <Wisps className="absolute bottom-44 left-12 h-16 w-10 text-ink/15" />
      <LampLogo className="absolute bottom-0 left-0 h-28 w-28" />
    </div>
  );
}

/* Ready-made lists for the landing page */
export const COOKING_ICONS: FloatItem[] = [
  { Icon: SaltShaker, left: "6%", size: 44, delay: -4, dur: 26, drift: 24 },
  { Icon: WoodenSpoon, left: "18%", size: 46, delay: -12, dur: 30, drift: -20 },
  { Icon: Pan, left: "31%", size: 50, delay: -20, dur: 28, drift: 18 },
  { Icon: Knife, left: "47%", size: 46, delay: -8, dur: 32, drift: -16 },
  { Icon: Pot, left: "62%", size: 50, delay: -16, dur: 27, drift: 22 },
  { Icon: PepperGrinder, left: "76%", size: 44, delay: -2, dur: 31, drift: -24 },
  { Icon: CuttingBoard, left: "90%", size: 48, delay: -24, dur: 29, drift: 14 },
];

export const PANTRY_ICONS: FloatItem[] = [
  { Icon: Tomato, left: "5%", size: 46, delay: -3, dur: 28, drift: 20 },
  { Icon: Coin, left: "15%", size: 40, delay: -14, dur: 31, drift: -18 },
  { Icon: Carrot, left: "27%", size: 48, delay: -9, dur: 27, drift: 22 },
  { Icon: Lemon, left: "40%", size: 44, delay: -21, dur: 30, drift: -14 },
  { Icon: Coin, left: "53%", size: 38, delay: -6, dur: 29, drift: 16 },
  { Icon: Garlic, left: "66%", size: 44, delay: -17, dur: 32, drift: -22 },
  { Icon: Mushroom, left: "78%", size: 46, delay: -11, dur: 26, drift: 18 },
  { Icon: Chilli, left: "91%", size: 44, delay: -1, dur: 30, drift: -12 },
];