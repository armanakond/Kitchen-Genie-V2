import Link from "next/link";
import type { CSSProperties } from "react";
import Reveal from "@/components/Reveal";
import { IslandBay, IslandReef, IslandSkillet, Padlock } from "@/components/art/Islands";
import { CompassRoseBig } from "@/components/art/Nautical";
import { GoldDivider } from "@/components/art/Luxe";

type P = { className?: string };
const v = (o: Record<string, string | number>) => o as unknown as CSSProperties;

/* ------------------------------------------------------------------ */
/* Small drawings                                                      */
/* ------------------------------------------------------------------ */

export function PuffyCloud({ className, id }: P & { id: string }) {
  return (
    <svg viewBox="0 0 220 110" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}c`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbf0d2" />
          <stop offset=".7" stopColor="#ecd9aa" />
          <stop offset="1" stopColor="#c9b283" />
        </linearGradient>
      </defs>
      <g fill={`url(#${id}c)`}>
        <circle cx="58" cy="70" r="30" />
        <circle cx="98" cy="52" r="38" />
        <circle cx="142" cy="58" r="34" />
        <circle cx="176" cy="74" r="26" />
        <rect x="40" y="70" width="150" height="30" rx="15" />
      </g>
      <path d="M70 46C84 28 112 24 130 38" stroke="#fff" strokeOpacity=".55" strokeWidth="3.500" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function Gull({ className }: P) {
  return (
    <svg viewBox="0 0 44 18" className={className} aria-hidden="true" focusable="false" fill="none">
      <path className="lx-flap" d="M2 14C8 2 16 2 22 12C28 2 36 2 42 14" stroke="#f7efe0" strokeWidth="2.400" strokeLinecap="round" />
    </svg>
  );
}

export function Serpent({ className }: P) {
  return (
    <svg viewBox="0 0 170 80" className={className} aria-hidden="true" focusable="false" fill="none" strokeLinecap="round">
      <g stroke="#2a7482" strokeWidth="11">
        <path d="M6 72C16 36 38 36 48 72" />
        <path d="M56 72C66 30 90 30 100 72" />
        <path d="M108 72C114 44 128 40 138 46" />
      </g>
      <g stroke="#5fc3c4" strokeWidth="4" opacity=".7">
        <path d="M10 62C18 42 34 42 42 62" />
        <path d="M60 62C68 38 86 38 94 62" />
      </g>
      <path d="M134 46c6-14 22-16 30-6 3 5-2 9-8 8-6 0-10 4-10 14z" fill="#2a7482" />
      <circle cx="152" cy="40" r="2.200" fill="#f7efe0" />
      <path d="M26 38l4-9 4 9M74 34l4-10 4 10" fill="#2a7482" stroke="#2a7482" strokeWidth="2" />
    </svg>
  );
}

export function Dolphin({ className }: P) {
  return (
    <svg viewBox="0 0 130 70" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="dolph" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6cbac6" />
          <stop offset="1" stopColor="#2c6b82" />
        </linearGradient>
      </defs>
      <path d="M4 46C16 14 54 4 86 20c12 6 18 16 32 18-12 8-22 6-30 2C62 56 26 58 4 46z" fill="url(#dolph)" />
      <path d="M54 16c4-10 12-12 18-8-4 4-8 8-10 14z" fill="#2c6b82" />
      <path d="M112 38l12-12M112 40l14 8" stroke="#2c6b82" strokeWidth="5" strokeLinecap="round" />
      <circle cx="30" cy="30" r="1.800" fill="#e9fbff" />
      <g fill="#bfeeee" opacity=".7">
        <circle cx="20" cy="62" r="2" />
        <circle cx="40" cy="66" r="1.600" />
        <circle cx="96" cy="60" r="2" />
      </g>
    </svg>
  );
}

export function WhaleTail({ className }: P) {
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden="true" focusable="false">
      <path
        d="M40 80V46c0-8-4-14-16-16C12 28 4 20 0 8c14 2 28 8 40 20C52 16 66 10 80 8c-4 12-12 20-24 22-12 2-16 8-16 16"
        fill="#2f7e95"
        stroke="#7fd3d0"
        strokeOpacity=".6"
        strokeWidth="1.400"
      />
    </svg>
  );
}

export function Swell({ className }: P) {
  return (
    <svg viewBox="0 0 420 170" preserveAspectRatio="none" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="swell" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2d7d90" />
          <stop offset="1" stopColor="#123650" />
        </linearGradient>
      </defs>
      <path d="M0 170V92C44 70 88 60 130 80c28 14 48-8 86-6 52 3 90-20 204 6V170z" fill="url(#swell)" />
      <path d="M0 112C50 92 92 84 134 102c30 12 52-10 90-8 52 3 92-18 196 4" stroke="#f1e2bb" strokeOpacity=".7" strokeWidth="2.400" fill="none" strokeLinecap="round" />
      <path d="M112 80c10-20 40-16 38 6-2 14-20 16-28 4" stroke="#f1e2bb" strokeOpacity=".8" strokeWidth="2.600" fill="none" strokeLinecap="round" />
      <path d="M300 92c8-14 30-12 30 4s-16 14-22 4" stroke="#f1e2bb" strokeOpacity=".7" strokeWidth="2.200" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function WindSwirl({ className }: P) {
  return (
    <svg viewBox="0 0 90 40" className={className} aria-hidden="true" focusable="false" fill="none" stroke="#f1e2bb" strokeOpacity=".45" strokeWidth="2" strokeLinecap="round">
      <path d="M2 26C20 26 30 10 48 12c14 2 16 16 6 18-8 1-10-8-2-9" />
      <path d="M8 34C26 34 46 32 74 30" />
    </svg>
  );
}

export function Sail({ className }: P) {
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden="true" focusable="false" strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <radialGradient id="shipglow">
          <stop offset="0" stopColor="#ffe9a8" stopOpacity=".9" />
          <stop offset="1" stopColor="#f2a81d" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle className="animate-lantern" cx="62" cy="52" r="12" fill="url(#shipglow)" />
      <path d="M40 8V54" stroke="#4a2c14" strokeWidth="3.500" />
      <path d="M40 10C58 18 62 36 60 50H40z" fill="#fbefd0" stroke="#1d1410" strokeWidth="2" />
      <path d="M37 14C22 22 18 38 20 50H37z" fill="#f0dcae" stroke="#1d1410" strokeWidth="2" />
      <path d="M40 8V2l10 3-10 3z" fill="#d6402a" stroke="#1d1410" strokeWidth="1.600" />
      <path d="M8 52H72C68 64 58 70 44 70H34C22 70 12 64 8 52z" fill="#7a4a24" stroke="#1d1410" strokeWidth="2.400" />
      <path d="M12 58H68" stroke="#f2a81d" strokeWidth="2.200" />
      <circle cx="64" cy="48" r="3" fill="#ffe08a" stroke="#1d1410" strokeWidth="1.400" />
    </svg>
  );
}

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
/* Skills section                                                      */
/* ------------------------------------------------------------------ */

export function SkillsMapBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,color-mix(in_srgb,var(--sea)_30%,var(--bg)),var(--bg)_75%)]" />
      <div className="absolute -left-[10%] top-[18%] h-[60%] w-[45%] rounded-full bg-[color-mix(in_srgb,var(--sea)_20%,transparent)] blur-3xl" />
      <div className="absolute -right-[8%] top-[10%] h-[70%] w-[40%] rounded-full bg-[color-mix(in_srgb,var(--sea)_18%,transparent)] blur-3xl" />
      <MapGrid className="text-sea/15" />

      {/* coastlines */}
      <FlowLines className="absolute -left-10 top-[30%] h-[28rem] w-[40rem] text-ink/10" seed={1} mask="radial-gradient(ellipse at 20% 40%, #000 0%, transparent 68%)" />
      <FlowLines className="absolute -right-12 top-[24%] h-[28rem] w-[40rem] text-ink/10" seed={4} mask="radial-gradient(ellipse at 80% 40%, #000 0%, transparent 68%)" />

      {/* clouds */}
      <PuffyCloud id="ca" className="lx-sway absolute left-[4%] top-[4%] w-56 md:w-72" />
      <PuffyCloud id="cb" className="absolute left-[14%] top-[22%] w-32 opacity-90" />
      <PuffyCloud id="cc" className="lx-sway absolute right-[6%] top-[3%] w-60 md:w-80" />
      <PuffyCloud id="cd" className="absolute right-[2%] top-[20%] w-52" />
      <PuffyCloud id="ce" className="lx-sway absolute right-[24%] top-[6%] hidden w-28 opacity-80 md:block" />

      {/* gulls */}
      <Gull className="absolute left-[20%] top-[9%] h-4 w-10" />
      <Gull className="absolute left-[26%] top-[14%] h-3 w-8" />
      <Gull className="absolute left-[9%] top-[20%] h-4 w-10" />
      <Gull className="absolute right-[22%] top-[14%] h-4 w-10" />
      <Gull className="absolute right-[30%] top-[22%] h-3 w-8" />

      {/* sea life */}
      <Serpent className="bob absolute bottom-[14%] left-[14%] hidden w-40 opacity-60 md:block" />
      <Dolphin className="bob absolute bottom-[26%] right-[8%] hidden w-24 opacity-70 md:block" />
      <WhaleTail className="bob absolute bottom-[10%] right-[26%] hidden w-14 opacity-60 md:block" />
      <WindSwirl className="absolute bottom-[30%] left-[4%] hidden w-24 md:block" />
      <WindSwirl className="absolute bottom-[34%] right-[3%] hidden w-24 -scale-x-100 md:block" />

      {/* breaking waves in the corners */}
      <Swell className="absolute -bottom-6 -left-4 h-32 w-[22rem] opacity-80" />
      <Swell className="absolute -bottom-6 -right-4 h-32 w-[22rem] -scale-x-100 opacity-80" />

      {/* ribbon peeking in at the bottom */}
      <svg viewBox="0 0 520 70" className="absolute -bottom-5 left-1/2 hidden w-[32rem] -translate-x-1/2 opacity-80 md:block" focusable="false">
        <path d="M70 18H450V56H70z" fill="#e8d4a0" />
        <path d="M70 18C36 18 24 30 34 44 22 54 44 64 70 56z" fill="#c9b27a" />
        <path d="M450 18c34 0 46 12 36 26 12 10-10 20-36 12z" fill="#c9b27a" />
        <path d="M70 18H450" stroke="#fff" strokeOpacity=".5" strokeWidth="2" />
      </svg>
    </div>
  );
}

type Skill = { name: string; text: string; ready: boolean };

const ISLANDS = [
  { Island: IslandSkillet, label: "Dry-Pan Searing Island", drop: "md:mt-0" },
  { Island: IslandBay, label: "Simmering Bay", drop: "md:mt-10" },
  { Island: IslandReef, label: "Blade Reef", drop: "md:mt-3" },
] as const;

function Stars() {
  return (
    <span aria-hidden="true" className="flex gap-0.5 text-gold">
      {[0, 1, 2].map((i) => (
        <svg key={i} viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinejoin="round">
          <path d="M12 3l2.700 5.600 6.100.9-4.400 4.300 1 6.100L12 17l-5.400 2.900 1-6.100L3.200 9.500l6.100-.9z" />
        </svg>
      ))}
    </span>
  );
}

export function SkillsMap({ skills }: { skills: Skill[] }) {
  return (
    <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-10 md:px-10 md:py-12">
      <Reveal>
        <div className="mx-auto flex w-fit items-center gap-2 rounded-full border border-gold/40 bg-card/80 px-4 py-1.5 text-sm">
          <svg viewBox="0 0 24 24" className="h-4 w-4 text-gold" fill="currentColor" aria-hidden="true">
            <path d="M12 2v14H5zM13 5l7 11h-7zM4 18h16l-2 3H6z" />
          </svg>
          <span>Your Voyage: 0 of 3 Islands Mastered</span>
          <span aria-hidden="true">•</span>
          <span>0% Explored</span>
        </div>
        <h2 className="lx-gold-text mt-4 text-center font-display text-4xl md:text-6xl">
          Islands on your map
        </h2>
        <GoldDivider className="mx-auto mt-4 w-56" />
        <p className="mt-3 text-center text-ink/80">
          Cook a skill 3 times to master it. Make the last one on your own.
        </p>
      </Reveal>

      <div className="relative mt-8 md:mt-10">
        {/* route, compass, ship (desktop) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 hidden h-[17rem] md:block">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" fill="none">
            <path d="M27 58C31 40 36 42 39 72" stroke="var(--ink)" strokeOpacity=".7" strokeWidth="2" strokeDasharray="2 9" strokeLinecap="round" vectorEffect="non-scaling-stroke" className="dash-flow" />
            <path d="M62 70C66 52 70 52 73 56" stroke="var(--ink)" strokeOpacity=".7" strokeWidth="2" strokeDasharray="2 9" strokeLinecap="round" vectorEffect="non-scaling-stroke" className="dash-flow" />
          </svg>
          <Sail className="animate-ship absolute left-[29%] top-[6%] w-16" />
          <CompassRoseBig className="absolute left-[59%] -top-3 h-24 w-24 text-gold opacity-80" />
        </div>

        <ul className="relative grid gap-10 md:grid-cols-3 md:gap-6">
          {skills.map((s, k) => {
            const { Island, label, drop } = ISLANDS[k] ?? ISLANDS[0];
            return (
              <li key={s.name} className={`flex flex-col items-center ${drop}`}>
                <Reveal from="zoom" delay={k * 150} className="flex w-full flex-col items-center">
                  <Island id={`isl${k}`} className="w-60 md:w-64" />
                  <p className="-mt-2 text-center font-display text-lg text-ink">{label}</p>

                  <div
                    className={`lx-card mt-3 w-full max-w-[19rem] p-4 ${s.ready ? "shadow-[0_0_30px_-12px_color-mix(in_srgb,var(--gold)_55%,transparent)]" : "opacity-90"
                      }`}
                  >
                    <h3 className="font-display text-2xl leading-tight">{s.name}</h3>
                    <p className="mt-1 text-sm text-ink/80">{s.text}</p>

                    {s.ready ? (
                      <span className="mt-3 inline-block bg-okbg px-2 py-1 text-xs font-bold text-okink">Available now</span>
                    ) : (
                      <span className="mt-3 inline-flex items-center gap-1.5 bg-line/50 px-2 py-1 text-xs font-bold text-mute">
                        <Padlock className="h-3 w-3" /> Coming soon
                      </span>
                    )}

                    <div className="mt-3 flex items-center gap-2">
                      <div className="h-1.5 flex-1 rounded-full bg-line/70" />
                      {!s.ready && <Padlock className="h-4 w-4 shrink-0 opacity-80" />}
                    </div>
                    {s.ready && (
                      <>
                        <div className="mt-1.5 flex items-center justify-between text-xs text-mute">
                          <span>0 of 3 cooks completed</span>
                          <Stars />
                        </div>
                        <Link
                          href="/signup"
                          className="lift mt-3 flex min-h-10 items-center justify-center gap-2 rounded-md bg-pri font-bold text-onpri shadow-[0_6px_18px_-8px_var(--pri)]"
                        >
                          Sail &amp; Cook <span aria-hidden="true">→</span>
                        </Link>
                      </>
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