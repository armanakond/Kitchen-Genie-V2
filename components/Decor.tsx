import type { CSSProperties } from "react";

export function PanIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <ellipse cx="13" cy="21" rx="9" ry="6" />
      <path d="M22 19 L30 15" />
      <path d="M10 13 C7 10 11 8 11 4 C15 7 16 10 14 13" />
    </svg>
  );
}

export function Compass({ className = "" }: { className?: string }) {
  const ticks = Array.from({ length: 72 }, (_, i) => i * 5);
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 200"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      shapeRendering="geometricPrecision"
    >
      <g className="compass-ring">
        <circle cx="100" cy="100" r="95" strokeWidth="3.5" />
        <circle cx="100" cy="100" r="88" strokeWidth="1" opacity="0.7" />
        <g stroke="var(--gold)">
          {ticks.map((a) => (
            <line
              key={a}
              x1="100"
              y1="12"
              x2="100"
              y2={a % 90 === 0 ? 28 : a % 30 === 0 ? 22 : a % 10 === 0 ? 19 : 16}
              strokeWidth={a % 90 === 0 ? 3 : a % 30 === 0 ? 2 : 1}
              transform={`rotate(${a} 100 100)`}
            />
          ))}
        </g>
        {(
          [
            ["N", 0],
            ["E", 90],
            ["S", 180],
            ["W", 270],
          ] as const
        ).map(([t, a]) => (
          <text
            key={t}
            x="100"
            y="46"
            textAnchor="middle"
            fontSize="13"
            fontWeight="700"
            fill="var(--gold)"
            stroke="none"
            transform={`rotate(${a} 100 100)`}
            style={{ fontFamily: "var(--font-pirata), serif" }}
          >
            {t}
          </text>
        ))}
        <circle cx="100" cy="100" r="72" strokeDasharray="2 6" opacity="0.8" />
      </g>
      <circle cx="100" cy="100" r="54" strokeWidth="1.2" opacity="0.6" />
      <path
        d="M100 40 L106 94 L160 100 L106 106 L100 160 L94 106 L40 100 L94 94 Z"
        fill="var(--gold)"
        fillOpacity="0.18"
        stroke="var(--gold)"
        strokeWidth="1.2"
      />
      <g className="compass-needle" stroke="none">
        <path d="M100 28 L114 100 L86 100 Z" fill="var(--pri)" />
        <path d="M100 172 L114 100 L86 100 Z" fill="currentColor" opacity="0.7" />
      </g>
      <circle cx="100" cy="100" r="7" fill="var(--card)" stroke="currentColor" strokeWidth="3" />
    </svg>
  );
}

export function Island({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 64 48" className={className}>
      <path d="M4 40 Q32 30 60 40 Q32 48 4 40Z" fill="var(--gold)" />
      <path d="M32 34 V14" stroke="var(--ink)" strokeWidth="2" />
      <path d="M32 14 Q22 12 18 20 Q26 16 32 18 Q38 16 46 20 Q42 12 32 14Z" fill="var(--ok)" />
    </svg>
  );
}

function wave(base: number, amp: number, half: number, close: boolean) {
  const k = 1200 / half;
  let d = `M0 ${base} Q${half / 2} ${base - amp * 2} ${half} ${base}`;
  for (let i = 2; i <= k; i++) d += ` T${half * i} ${base}`;
  return close ? `${d} V120 H0 Z` : d;
}

const LAYERS = [
  {
    base: 34, amp: 10, half: 300, dur: 38, bob: 7, rev: false, foam: false, op: 0.5,
    top: "color-mix(in srgb, var(--sea) 40%, var(--bg))",
    bottom: "color-mix(in srgb, var(--sea) 55%, var(--bg))",
  },
  {
    base: 46, amp: 13, half: 200, dur: 26, bob: 5, rev: true, foam: true, op: 0.7,
    top: "color-mix(in srgb, var(--sea) 62%, var(--bg))",
    bottom: "var(--sea)",
  },
  {
    base: 60, amp: 11, half: 150, dur: 18, bob: 6, rev: false, foam: true, op: 0.9,
    top: "color-mix(in srgb, var(--sea) 85%, white)",
    bottom: "color-mix(in srgb, var(--sea) 80%, black)",
  },
  {
    base: 76, amp: 9, half: 100, dur: 12, bob: 4, rev: true, foam: true, op: 1,
    top: "var(--sea)",
    bottom: "color-mix(in srgb, var(--sea) 55%, black)",
  },
];

export function Ocean({ id, className = "" }: { id: string; className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none relative h-32 overflow-hidden ${className}`}>
      {LAYERS.map((l, i) => (
        <div
          key={i}
          className="wave-bob absolute inset-x-0 bottom-0 h-full"
          style={{ "--bob": `${l.bob}s`, opacity: l.op } as CSSProperties}
        >
          <svg
            viewBox="0 0 2400 120"
            preserveAspectRatio="none"
            className={`wave-layer block h-full w-[200%] ${l.rev ? "rev" : ""}`}
            style={{ "--dur": `${l.dur}s` } as CSSProperties}
          >
            <defs>
              <linearGradient id={`${id}-w${i}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" style={{ stopColor: l.top }} />
                <stop offset="1" style={{ stopColor: l.bottom }} />
              </linearGradient>
            </defs>
            {[0, 1200].map((x) => (
              <g key={x} transform={`translate(${x} 0)`}>
                <path d={wave(l.base, l.amp, l.half, true)} fill={`url(#${id}-w${i})`} />
                {l.foam && (
                  <path
                    d={wave(l.base, l.amp, l.half, false)}
                    fill="none"
                    stroke="white"
                    strokeOpacity="0.55"
                    strokeWidth="2.5"
                  />
                )}
              </g>
            ))}
          </svg>
        </div>
      ))}
      <div className="glint absolute inset-0" />
    </div>
  );
}

export function MiniBoat({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 40" className={className}>
      <path
        d="M4 28 H44 C42 36 36 38 30 38 H18 C12 38 6 36 4 28 Z"
        fill="#6b4226"
        stroke="#2a1608"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <rect x="23" y="6" width="2.5" height="22" fill="#3b2414" />
      <path
        d="M26 8 C38 10 40 20 36 26 C32 24 29 24 26 26 Z"
        fill="#fff3d6"
        stroke="#2a1608"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M23 12 C14 14 12 22 16 26 C19 24 21 24 23 26 Z"
        fill="#ffe9bd"
        stroke="#2a1608"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}