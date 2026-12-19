import Link from "next/link";
import type { CSSProperties } from "react";
import Reveal from "@/components/Reveal";
import { GoldDivider } from "@/components/art/Luxe";
import { KnifeLine, LockLine, PanLine, PotLine } from "@/components/art/SkillIcons";

type P = { className?: string };
const v = (o: Record<string, string | number>) => o as unknown as CSSProperties;

/* ------------------------------------------------------------------ */
/* Shared helpers (also used by the For students backdrop)              */
/* ------------------------------------------------------------------ */

/** Flowing, map-like parallel lines. Fades out from the corner it is placed in. */
export function FlowLines({
  className = "",
  seed = 0,
  lines = 9,
  dashed = false,
  mask = "radial-gradient(ellipse at 0% 0%, #000 10%, transparent 70%)",
}: P & { seed?: number; lines?: number; dashed?: boolean; mask?: string }) {
  const paths = Array.from({ length: lines }, (_, i) => {
    let d = "";
    for (let x = 0; x <= 600; x += 25) {
      const y = 30 + i * 30 + 26 * Math.sin(x / 95 + i * 0.4 + seed) + 13 * Math.sin(x / 38 + i * 0.9 + seed * 2);
      d += `${x ? "L" : "M"}${x} ${y.toFixed(1)}`;
    }
    return d;
  });
  return (
    <svg
      viewBox="0 0 600 340"
      className={className}
      style={{ WebkitMaskImage: mask, maskImage: mask }}
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeLinejoin="round"
    >
      {paths.map((d, i) => (
        <path key={i} d={d} strokeWidth="1.300" strokeDasharray={dashed && i % 3 === 1 ? "5 6" : undefined} opacity={0.9 - i * 0.05} />
      ))}
    </svg>
  );
}

export function MapGrid({ className = "", size = 72 }: P & { size?: number }) {
  return (
    <svg className={`absolute inset-0 h-full w-full ${className}`} aria-hidden="true" focusable="false">
      <defs>
        <pattern id={`grid${size}`} width={size} height={size} patternUnits="userSpaceOnUse">
          <path d={`M${size} 0H0V${size}`} fill="none" stroke="currentColor" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#grid${size})`} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Skills backdrop: soft drifting clouds, rolling waves, leaping fish   */
/* ------------------------------------------------------------------ */

export function AtmoCloud({ className, id }: P & { id: string }) {
  return (
    <svg viewBox="0 0 320 110" className={className} aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={id}>
          <stop offset="0" style={{ stopColor: "var(--cloud)" }} />
          <stop offset="1" style={{ stopColor: "var(--cloud)", stopOpacity: 0 }} />
        </radialGradient>
      </defs>
      <g fill={`url(#${id})`}>
        <ellipse cx="86" cy="68" rx="84" ry="32" />
        <ellipse cx="150" cy="46" rx="78" ry="38" />
        <ellipse cx="226" cy="62" rx="84" ry="34" />
        <ellipse cx="160" cy="76" rx="150" ry="26" />
      </g>
    </svg>
  );
}

const CLOUDS = [
  { id: "ac1", top: "5%", w: "26rem", t: 120, d: -20 },
  { id: "ac2", top: "20%", w: "18rem", t: 150, d: -95 },
  { id: "ac3", top: "2%", w: "15rem", t: 100, d: -70 },
  { id: "ac4", top: "34%", w: "22rem", t: 170, d: -40 },
  { id: "ac5", top: "13%", w: "12rem", t: 135, d: -120 },
];

function wavePath(width: number, y: number, amp: number, period: number, close = true) {
  let d = `M0 ${y}`;
  for (let x = 0; x < width; x += period) d += ` q${period / 4} ${-amp} ${period / 2} 0 t${period / 2} 0`;
  return close ? `${d} V100 H0 Z` : d;
}

function Wave({ y, amp, period, fill, dur }: { y: number; amp: number; period: number; fill: string; dur: string }) {
  return (
    <svg
      viewBox="0 0 1600 100"
      preserveAspectRatio="none"
      className="wave-drift absolute bottom-0 left-0 h-full w-[200%]"
      style={{ animationDuration: dur }}
      aria-hidden="true"
      focusable="false"
    >
      <path d={wavePath(1600, y, amp, period)} style={{ fill }} />
      <path d={wavePath(1600, y, amp, period, false)} fill="none" stroke="var(--gold)" strokeOpacity=".4" strokeWidth="1.200" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function Fish({ className }: P) {
  return (
    <svg viewBox="0 0 64 28" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="fishbody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fc3d4" />
          <stop offset=".55" stopColor="#4f93aa" />
          <stop offset="1" stopColor="#d7ebf0" />
        </linearGradient>
      </defs>
      <path d="M2 14C12 2 34 2 48 12L62 3 57 14 62 25 48 16C34 26 12 26 2 14z" fill="url(#fishbody)" />
      <path d="M20 8c6 3 8 9 6 12" stroke="#2f6f86" strokeOpacity=".5" strokeWidth="1.200" fill="none" />
      <circle cx="11" cy="12" r="1.500" fill="#0c2a3a" />
    </svg>
  );
}

const FISH = [
  { left: "14%", t: 12, d: -3, dx: 110, h: 84 },
  { left: "48%", t: 15, d: -9, dx: -120, h: 100 },
  { left: "76%", t: 13, d: -6, dx: 100, h: 76 },
];

export function SkillsMapBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_34%,color-mix(in_srgb,var(--sea)_26%,var(--bg)),var(--bg)_76%)]" />
      <MapGrid className="text-sea/12" />

      {CLOUDS.map((c, i) => (
        <div
          key={c.id}
          className={`lx-cloud absolute left-0 ${i > 2 ? "hidden md:block" : ""}`}
          style={v({ top: c.top, width: c.w, "--t": `${c.t}s`, "--d": `${c.d}s` })}
        >
          <AtmoCloud id={c.id} className="w-full" />
        </div>
      ))}

      <div className="absolute inset-x-0 bottom-0 h-36">
        <Wave y={44} amp={6} period={100} dur="46s" fill="color-mix(in srgb, var(--sea) 30%, var(--bg))" />
        {FISH.map((f, i) => (
          <span
            key={i}
            className="lx-leap absolute bottom-[3.6rem] hidden md:block"
            style={v({ left: f.left, "--t": `${f.t}s`, "--d": `${f.d}s`, "--dx": `${f.dx}px`, "--h": `${f.h}px` })}
          >
            <Fish className={`h-6 w-12 ${f.dx < 0 ? "-scale-x-100" : ""}`} />
          </span>
        ))}
        <Wave y={58} amp={6} period={80} dur="32s" fill="color-mix(in srgb, var(--sea) 52%, var(--bg))" />
        <Wave y={74} amp={5} period={100} dur="22s" fill="color-mix(in srgb, var(--sea) 76%, var(--bg))" />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Skills content                                                      */
/* ------------------------------------------------------------------ */

type Skill = { name: string; text: string; ready: boolean };

const ICONS = [PanLine, PotLine, KnifeLine] as const;
const NUMERALS = ["I", "II", "III"] as const;
const STEPS = ["Cook 1", "Cook 2", "Solo"] as const;

export function SkillsMap({ skills }: { skills: Skill[] }) {
  return (
    <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-44 pt-12 md:px-10 md:pb-40 md:pt-16">
      <Reveal>
        <h2 className="lx-gold-text text-center font-display text-4xl md:text-6xl">Skills you’ll build</h2>
        <GoldDivider className="mx-auto mt-4 w-56" />
        <p className="mt-3 text-center text-ink/80">
          Cook a skill 3 times to master it. Make the last one on your own.
        </p>
      </Reveal>

      <div className="relative mt-12">
        {/* the path that links the three stages */}
        <div
          aria-hidden="true"
          className="absolute left-[16.6%] right-[16.6%] top-5 hidden h-px bg-linear-to-r from-gold/70 via-gold/35 to-gold/15 md:block"
        />

        <ul className="grid gap-8 md:grid-cols-3 md:gap-6">
          {skills.map((s, k) => {
            const Icon = ICONS[k] ?? PanLine;
            return (
              <li key={s.name}>
                <Reveal from="zoom" delay={k * 150} className="flex flex-col items-center">
                  <span className="relative z-10 grid h-10 w-10 place-items-center rounded-full border border-gold/60 bg-bg font-display text-gold">
                    {NUMERALS[k]}
                  </span>

                  <div
                    className={`lx-card mt-5 w-full p-6 ${s.ready ? "shadow-[0_0_34px_-14px_color-mix(in_srgb,var(--gold)_55%,transparent)]" : ""
                      }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="grid h-12 w-12 place-items-center rounded-full border border-gold/40 text-gold">
                        <Icon className="h-6 w-6" />
                      </span>
                      {s.ready ? (
                        <span className="bg-okbg px-2 py-1 text-xs font-bold text-okink">Available now</span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 bg-line/50 px-2 py-1 text-xs font-bold text-mute">
                          <LockLine className="h-3.5 w-3.5" /> Coming soon
                        </span>
                      )}
                    </div>

                    <h3 className="mt-4 font-display text-2xl leading-tight">{s.name}</h3>
                    <p className="mt-1 text-ink/80">{s.text}</p>

                    <div className="mt-5">
                      <div className="flex gap-1.5" aria-hidden="true">
                        {STEPS.map((t) => (
                          <span key={t} className="h-1.5 flex-1 rounded-full bg-line/70" />
                        ))}
                      </div>
                      <div className="mt-1.5 flex justify-between text-xs text-mute" aria-hidden="true">
                        {STEPS.map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>
                      <p className="sr-only">Three cooks to master this skill. The last one is in Solo mode.</p>
                    </div>

                    {s.ready && (
                      <Link
                        href="/signup"
                        className="lift group mt-5 flex min-h-11 items-center justify-center gap-2 rounded-[8px] bg-linear-to-b from-pri to-[color-mix(in_srgb,var(--pri)_78%,black)] font-bold text-onpri shadow-[inset_0_1px_0_rgb(255_255_255/0.28),0_12px_26px_-12px_var(--pri)]"
                      >
                        Start this skill
                        <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                      </Link>
                    )}
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}