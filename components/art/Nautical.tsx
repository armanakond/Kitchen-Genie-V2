import type { CSSProperties } from "react";

type P = { className?: string; style?: CSSProperties };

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
      <g>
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