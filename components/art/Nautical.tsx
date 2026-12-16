import type { CSSProperties } from "react";

type P = { className?: string; style?: CSSProperties };

const INK = "#1d1410";

/* ------------------------------------------------------------------ */
/* Ship                                                                */
/* ------------------------------------------------------------------ */

export function Ship({ className }: P) {
  return (
    <svg
      viewBox="0 0 190 140"
      className={className}
      aria-hidden="true"
      focusable="false"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <defs>
        <radialGradient id="ship-glow">
          <stop offset="0" stopColor="#ffe9a8" stopOpacity="0.95" />
          <stop offset="1" stopColor="#f2a81d" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g transform="translate(8 0)">
        {/* lantern glow */}
        <circle className="animate-lantern" cx="164" cy="68" r="17" fill="url(#ship-glow)" />
        <circle className="animate-lantern" cx="136" cy="56" r="11" fill="url(#ship-glow)" />

        {/* masts */}
        <path d="M84 76V12M44 76V26M140 60V24" stroke="#4a2c14" strokeWidth="5" />

        {/* jib on the bowsprit */}
        <path d="M-2 62 42 28 40 72z" fill="#f3e2b8" stroke={INK} strokeWidth="2.5" />
        <path d="M10 73-2 62" stroke="#4a2c14" strokeWidth="4" />

        {/* sails */}
        <path d="M26 34C34 41 54 41 62 34L63 58C54 64 34 64 25 58z" fill="#f3e2b8" stroke={INK} strokeWidth="2.5" />
        <path d="M56 20C70 30 98 30 112 20L114 62C98 70 70 70 54 62z" fill="#fbefd0" stroke={INK} strokeWidth="2.5" />
        <path d="M142 28V58H114z" fill="#fbefd0" stroke={INK} strokeWidth="2.5" />
        <path d="M70 28V64M84 31V68M98 28V64" stroke="#cdb87f" strokeWidth="1.3" opacity=".75" />
        <path d="M52 19H116M22 33H66" stroke="#4a2c14" strokeWidth="4" />

        {/* flag */}
        <path d="M84 12V2" stroke="#4a2c14" strokeWidth="3" />
        <path d="M84 3 100 8 84 13z" fill="#d6402a" stroke={INK} strokeWidth="2" />

        {/* hull */}
        <path
          d="M10 72C14 98 40 114 72 116L140 116C160 114 170 100 174 74L160 78H26z"
          fill="#6b3f22"
          stroke={INK}
          strokeWidth="2.8"
        />
        <path d="M26 78H160" stroke="#f2a81d" strokeWidth="3" />
        <path d="M20 90C54 104 118 104 166 90M30 102C62 112 116 112 154 102" stroke="#3d2412" strokeWidth="1.8" fill="none" />

        {/* stern cabin */}
        <path d="M128 58H172V78H128z" fill="#7a4a24" stroke={INK} strokeWidth="2.5" />
        <path d="M126 58H174" stroke="#f2a81d" strokeWidth="3" />
        <rect x="134" y="64" width="7" height="8" rx="1" fill="#ffd36b" stroke={INK} strokeWidth="1.5" />
        <rect x="147" y="64" width="7" height="8" rx="1" fill="#ffd36b" stroke={INK} strokeWidth="1.5" />
        <rect x="160" y="64" width="7" height="8" rx="1" fill="#ffd36b" stroke={INK} strokeWidth="1.5" />

        {/* lanterns */}
        <path d="M164 57v5" stroke={INK} strokeWidth="2" />
        <circle cx="164" cy="66" r="4" fill="#ffe08a" stroke={INK} strokeWidth="1.8" />
        <path d="M136 46v5" stroke={INK} strokeWidth="2" />
        <circle cx="136" cy="55" r="3.2" fill="#ffe08a" stroke={INK} strokeWidth="1.6" />
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Waves                                                               */
/* ------------------------------------------------------------------ */

function wavePath(width: number, y: number, amp: number, period: number, close = true) {
  let d = `M0 ${y}`;
  for (let x = 0; x < width; x += period) {
    d += ` q${period / 4} ${-amp} ${period / 2} 0 t${period / 2} 0`;
  }
  return close ? `${d} V100 H0 Z` : d;
}

// small spiral "curl" that sits on each crest
function curls(width: number, y: number, amp: number, every: number) {
  let d = "";
  for (let x = 25; x < width; x += every) {
    const cy = y - amp / 2 + 7;
    d += `M${x} ${cy}a5 5 0 1 1 5 5a3 3 0 1 1-3-3`;
  }
  return d;
}

export function WaveLayer({
  y,
  amp,
  period,
  fill,
  dur,
  crest = "rgba(246,227,176,.6)",
  swirls = true,
}: {
  y: number;
  amp: number;
  period: number;
  fill: string;
  dur: string;
  crest?: string;
  swirls?: boolean;
}) {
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
      <path
        d={wavePath(1600, y, amp, period, false)}
        fill="none"
        stroke={crest}
        strokeWidth="1.6"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
      {swirls && (
        <path
          d={curls(1600, y, amp, period * 2)}
          fill="none"
          stroke={crest}
          strokeWidth="1.4"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      )}
    </svg>
  );
}

// Layer order: back wave, then the ship (so its hull sits in the water), then the
// middle and front waves over the lower part of the hull.
export function NauticalSea({ className = "" }: P) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 bottom-0 z-10 h-48 overflow-hidden ${className}`}
    >
      <div className="absolute inset-x-0 bottom-[28%] h-28 bg-[radial-gradient(ellipse_at_18%_100%,color-mix(in_srgb,var(--gold)_26%,transparent),transparent_62%)]" />

      <WaveLayer y={48} amp={7} period={100} dur="38s" fill="color-mix(in srgb, var(--sea) 30%, var(--bg))" />

      <div className="absolute bottom-[37%] left-[13%]">
        <Ship className="animate-ship h-[6.6rem] w-[8.8rem]" />
      </div>

      <WaveLayer y={58} amp={7} period={80} dur="27s" fill="color-mix(in srgb, var(--sea) 52%, var(--bg))" />
      <WaveLayer y={72} amp={6} period={100} dur="19s" fill="color-mix(in srgb, var(--sea) 76%, var(--bg))" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Night-map backdrop                                                  */
/* ------------------------------------------------------------------ */

export function CompassRoseBig({ className }: P) {
  const ticks = Array.from({ length: 72 }, (_, i) => {
    const a = ((i * 5 - 90) * Math.PI) / 180;
    const len = i % 9 === 0 ? 8 : i % 3 === 0 ? 5 : 3;
    const r1 = 84;
    const r2 = r1 - len;
    return `M${(100 + r1 * Math.cos(a)).toFixed(1)} ${(100 + r1 * Math.sin(a)).toFixed(1)}L${(100 + r2 * Math.cos(a)).toFixed(1)} ${(100 + r2 * Math.sin(a)).toFixed(1)}`;
  }).join("");

  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinejoin="round"
    >
      <g className="spin-slow" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
        <circle cx="100" cy="100" r="84" />
        <circle cx="100" cy="100" r="66" strokeDasharray="1 4" />
        <path d={ticks} />
      </g>
      <g transform="rotate(45 100 100)">
        <path d="M100 40 106 94 160 100 106 106 100 160 94 106 40 100 94 94z" fill="currentColor" fillOpacity=".12" />
      </g>
      <path d="M100 14 109 91 186 100 109 109 100 186 91 109 14 100 91 91z" fill="currentColor" fillOpacity=".2" />
      <path d="M100 14V186M14 100H186" opacity=".5" />
      <circle cx="100" cy="100" r="9" />
      <circle cx="100" cy="100" r="2.5" fill="currentColor" />
      <g fill="currentColor" stroke="none" fontSize="12" textAnchor="middle" style={{ fontFamily: "var(--font-fraunces), serif" }}>
        <text x="100" y="11">N</text>
        <text x="100" y="198">S</text>
        <text x="193" y="104">E</text>
        <text x="7" y="104">W</text>
      </g>
    </svg>
  );
}

export function Constellation({ className }: P) {
  const pts: [number, number][] = [
    [12, 104],
    [44, 70],
    [78, 82],
    [104, 38],
    [142, 50],
    [124, 104],
  ];
  return (
    <svg viewBox="0 0 160 130" className={className} aria-hidden="true" focusable="false" fill="currentColor">
      <polyline
        points={pts.map((p) => p.join(",")).join(" ")}
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        opacity=".5"
      />
      <path d="M78 82 124 104" stroke="currentColor" strokeWidth="1" opacity=".5" />
      {pts.map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={i % 2 ? 2.6 : 3.6}
          className="animate-lantern"
          style={{ animationDelay: `${-i * 0.7}s` }}
        />
      ))}
    </svg>
  );
}

const STARS = [
  ["8%", "12%", 0], ["17%", "55%", 1.2], ["27%", "20%", 2.1], ["36%", "62%", 0.6], ["46%", "10%", 1.7],
  ["58%", "46%", 2.6], ["66%", "18%", 0.3], ["74%", "58%", 1.4], ["84%", "36%", 2.3], ["93%", "64%", 0.9],
  ["12%", "78%", 1.9], ["52%", "74%", 0.5],
] as const;

export function MapBackdrop({ className = "" }: P) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className}`}>
      <div className="absolute inset-0 bg-linear-to-b from-bg via-bg to-[color-mix(in_srgb,var(--sea)_16%,var(--bg))]" />

      {/* chart grid */}
      <svg className="absolute inset-0 h-full w-full text-sea/15" focusable="false">
        <defs>
          <pattern id="map-grid" width="72" height="72" patternUnits="userSpaceOnUse">
            <path d="M72 0H0V72" fill="none" stroke="currentColor" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#map-grid)" />
      </svg>

      {/* soft vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,transparent_45%,color-mix(in_srgb,var(--bg)_75%,transparent)_100%)]" />

      <CompassRoseBig className="absolute -right-12 -top-10 h-[26rem] w-[26rem] text-gold opacity-45" />
      <Constellation className="absolute left-[3%] top-[30%] h-40 w-40 text-gold/70" />

      {STARS.map(([l, t, d], i) => (
        <span
          key={i}
          className="animate-lantern absolute h-1 w-1 rounded-full bg-gold/80"
          style={{ left: l, top: t, animationDelay: `${-d}s`, animationDuration: `${3 + (i % 3)}s` }}
        />
      ))}
    </div>
  );
}