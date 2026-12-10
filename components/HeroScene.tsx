import type { CSSProperties, ReactNode } from "react";

const H = 176;
const CURL = "M0 0 c0 -10 10 -16 18 -12 c8 4 6 16 -4 16 c-7 0 -9 -8 -3 -9";

type Swell = { x: number; w: number; a: number };
type Layer = { tile: number; base: number; swells: Swell[] };

const BACK: Layer = {
  tile: 1600,
  base: 62,
  swells: [
    { x: 100, w: 420, a: 10 },
    { x: 720, w: 380, a: 14 },
    { x: 1180, w: 340, a: 9 },
  ],
};
const MID: Layer = {
  tile: 1280,
  base: 88,
  swells: [
    { x: 60, w: 360, a: 18 },
    { x: 520, w: 300, a: 14 },
    { x: 900, w: 340, a: 20 },
  ],
};
const FRONT: Layer = {
  tile: 1200,
  base: 116,
  swells: [
    { x: 40, w: 420, a: 12 },
    { x: 600, w: 360, a: 16 },
    { x: 1020, w: 140, a: 8 },
  ],
};

function ridge({ tile, base, swells }: Layer) {
  let d = `M0 ${base}`;
  for (const s of swells) {
    d += ` L${s.x} ${base}`;
    d += ` C${s.x + s.w * 0.25} ${base} ${s.x + s.w * 0.3} ${base - s.a} ${s.x + s.w * 0.5} ${base - s.a}`;
    d += ` C${s.x + s.w * 0.7} ${base - s.a} ${s.x + s.w * 0.75} ${base} ${s.x + s.w} ${base}`;
  }
  return `${d} L${tile} ${base}`;
}

type ArtProps = {
  layer: Layer;
  fill: string;
  rimOpacity: number;
  curlOpacity: number;
  curlScale: number;
  extra: number;
  glint?: boolean;
  foam?: boolean;
};

function Art({ layer, fill, rimOpacity, curlOpacity, curlScale, extra, glint, foam }: ArtProps) {
  const rim = ridge(layer);
  return (
    <>
      <path d={`${rim} V${H + extra} H0 Z`} fill={fill} />
      <path
        d={rim}
        fill="none"
        stroke="#64b5f6"
        strokeOpacity={rimOpacity}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {glint && (
        <path
          d={rim}
          transform="translate(0 -3)"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.55"
          strokeWidth="1"
        />
      )}
      {foam && (
        <path
          d={rim}
          transform="translate(0 7)"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.35"
          strokeWidth="2"
          strokeDasharray="2 9"
          strokeLinecap="round"
        />
      )}
      {layer.swells.map((s, i) => {
        const cx = s.x + s.w / 2;
        const cy = layer.base - s.a;
        const flip = i % 2 === 1;
        return (
          <path
            key={i}
            d={CURL}
            transform={`translate(${cx + (flip ? 10 : -10)} ${cy + 1}) scale(${flip ? -curlScale : curlScale
              } ${curlScale})`}
            fill="none"
            stroke="#cfe9ff"
            strokeOpacity={curlOpacity}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        );
      })}
    </>
  );
}

function WaveLayer({
  id,
  tile,
  extra = 0,
  className = "",
  children,
}: {
  id: string;
  tile: number;
  extra?: number;
  className?: string;
  children: ReactNode;
}) {
  const h = H + extra;
  return (
    <svg
      aria-hidden="true"
      width={tile * 4}
      height={h}
      viewBox={`0 0 ${tile * 4} ${h}`}
      className={`absolute left-0 max-w-none ${className}`}
      style={{ bottom: -extra, "--tile": `${tile}px`, willChange: "transform" } as CSSProperties}
    >
      <defs>
        <g id={`${id}-tile`}>{children}</g>
      </defs>
      {[0, 1, 2, 3].map((i) => (
        <use key={i} href={`#${id}-tile`} x={i * tile} />
      ))}
    </svg>
  );
}

function Ship({ id, flip }: { id: string; flip: boolean }) {
  return (
    <svg
      viewBox="0 0 160 130"
      className={`block h-auto w-full overflow-visible ${flip ? "[transform:scaleX(-1)]" : ""}`}
    >
      <defs>
        <radialGradient id={`${id}-lantern`}>
          <stop offset="0" stopColor="#ffd479" stopOpacity="0.95" />
          <stop offset="0.45" stopColor="#ff9a3c" stopOpacity="0.45" />
          <stop offset="1" stopColor="#ff9a3c" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle className="animate-lantern" cx="146" cy="60" r="22" fill={`url(#${id}-lantern)`} />
      <path
        d="M8 80 H152 C146 104 128 118 104 120 H56 C32 118 14 104 8 80 Z"
        fill="#6b4226"
        stroke="#2a1608"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M16 92 H144 M24 104 H136" stroke="#2a1608" strokeWidth="2" opacity="0.45" />
      <path d="M8 80 H152" stroke="#c9811f" strokeWidth="4" />
      <path
        d="M112 80 V58 H146 V80 Z"
        fill="#4a2e1a"
        stroke="#2a1608"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <rect x="120" y="64" width="9" height="9" rx="1.5" fill="#ffd479" />
      <path d="M146 55 V49" stroke="#2a1608" strokeWidth="2.5" />
      <rect x="141" y="55" width="10" height="9" rx="2" fill="#ffd479" stroke="#2a1608" strokeWidth="2" />
      <rect x="66" y="12" width="6" height="70" rx="2" fill="#3b2414" stroke="#2a1608" strokeWidth="2" />
      <path
        d="M72 18 C106 22 114 46 102 70 C90 64 82 66 72 70 Z"
        fill="#fff3d6"
        stroke="#2a1608"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M72 42 C88 44 98 47 104 52" stroke="#2a1608" strokeWidth="1.5" opacity="0.4" fill="none" />
      <path
        d="M66 26 C40 30 32 48 40 64 C50 60 58 62 66 64 Z"
        fill="#ffe9bd"
        stroke="#2a1608"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M69 12 L92 18 L69 24 Z" fill="#ff7a6b" stroke="#2a1608" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

export function HeroOcean({
  id = "hero",
  ship = "left",
}: {
  id?: string;
  ship?: "left" | "right";
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-44 overflow-hidden"
    >
      <WaveLayer id={`${id}-back`} tile={BACK.tile} className="animate-wave-slow">
        <Art layer={BACK} fill="#132a42" rimOpacity={0.45} curlOpacity={0.5} curlScale={0.75} extra={0} />
      </WaveLayer>

      <WaveLayer id={`${id}-mid`} tile={MID.tile} className="animate-wave-medium">
        <Art layer={MID} fill="#1a3b5c" rimOpacity={0.9} curlOpacity={0.9} curlScale={1.1} extra={0} foam />
      </WaveLayer>

      <div
        className={`absolute bottom-11 w-32 md:w-40 ${ship === "right" ? "right-[4%] md:right-[9%]" : "left-[4%] md:left-[9%]"
          }`}
      >
        <div className="animate-ship">
          <Ship id={id} flip={ship === "right"} />
        </div>
      </div>

      <div className="animate-wave-rise absolute inset-0">
        <WaveLayer id={`${id}-front`} tile={FRONT.tile} extra={16}>
          <Art layer={FRONT} fill="#224b73" rimOpacity={1} curlOpacity={1} curlScale={1} extra={16} glint />
        </WaveLayer>
      </div>
    </div>
  );
}

function Corner({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    >
      <path d="M4 60 V14 Q4 4 14 4 H60" />
      <path d="M10 60 V18 Q10 10 18 10 H60" opacity="0.6" />
      <g transform="translate(20 20)">
        <path
          d="M0 -11 L2.5 -2.5 L11 0 L2.5 2.5 L0 11 L-2.5 2.5 L-11 0 L-2.5 -2.5 Z"
          fill="currentColor"
          fillOpacity="0.5"
        />
        <circle r="3.5" />
      </g>
      <path d="M34 4 C40 12 46 12 52 4" opacity="0.7" />
      <path d="M4 34 C12 40 12 46 4 52" opacity="0.7" />
    </svg>
  );
}

export function HeroFrame() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute bottom-4 left-5 right-12 top-4 z-[15] hidden md:block"
    >
      <div className="chart-line absolute inset-0 border" />
      <div className="chart-line absolute inset-[6px] border" />
      <div className="chart-ruler-y absolute bottom-6 left-[9px] top-6 w-3" />
      <div className="chart-ruler-x absolute bottom-[9px] left-6 right-6 h-3" />
      <Corner className="chart-flourish absolute -left-1 -top-1 h-12 w-12" />
      <Corner className="chart-flourish absolute -bottom-1 -left-1 h-12 w-12 [transform:scaleY(-1)]" />
    </div>
  );
}

function Cloud({ transform }: { transform: string }) {
  return (
    <g transform={transform}>
      <circle cx="40" cy="30" r="22" />
      <circle cx="76" cy="18" r="28" />
      <circle cx="116" cy="32" r="20" />
      <rect x="18" y="30" width="118" height="22" rx="11" />
    </g>
  );
}

function Isle({ transform }: { transform: string }) {
  return (
    <g transform={transform}>
      <path d="M0 0 q34 -30 68 0 z" />
      <path d="M34 -20 v-24" stroke="var(--chart)" strokeWidth="3" fill="none" />
      <path
        d="M34 -44 q-16 -8 -26 4 M34 -44 q16 -8 26 4"
        stroke="var(--chart)"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
    </g>
  );
}

const EMBERS = [
  { l: "6%", d: 0, t: 10, x: 16, s: 4 },
  { l: "14%", d: 3, t: 12, x: -12, s: 3 },
  { l: "23%", d: 6, t: 9, x: 20, s: 4 },
  { l: "33%", d: 1.5, t: 11, x: -18, s: 3 },
  { l: "42%", d: 4.5, t: 13, x: 14, s: 4 },
  { l: "51%", d: 8, t: 10, x: -10, s: 3 },
  { l: "60%", d: 2, t: 12, x: 18, s: 4 },
  { l: "69%", d: 5.5, t: 9, x: -16, s: 3 },
  { l: "77%", d: 7, t: 11, x: 12, s: 4 },
  { l: "85%", d: 0.8, t: 13, x: -14, s: 3 },
  { l: "92%", d: 3.8, t: 10, x: 10, s: 4 },
];

export function HeroScene() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 800"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <g fill="var(--sea)" opacity="0.12">
          <Cloud transform="translate(120 120)" />
          <Cloud transform="translate(1020 90) scale(0.8)" />
          <Cloud transform="translate(640 210) scale(0.6)" />
        </g>
        <g stroke="var(--chart)" strokeLinecap="round">
          <path
            d="M-20 560 C 220 470 380 640 640 560 S 1020 430 1240 520 S 1420 560 1480 500"
            strokeOpacity="0.4"
            strokeWidth="2"
            strokeDasharray="6 10"
          />
          <path
            d="M-20 330 C 180 280 340 380 560 320 S 900 260 1100 330"
            strokeOpacity="0.25"
            strokeWidth="2"
            strokeDasharray="6 10"
          />
          <path d="M1226 500 l24 24 M1250 500 l-24 24" strokeOpacity="0.55" strokeWidth="3" />
        </g>
        <g fill="var(--chart)" opacity="0.3">
          <Isle transform="translate(1060 612)" />
          <Isle transform="translate(300 628) scale(0.7)" />
        </g>
      </svg>

      <div className="absolute inset-x-0 bottom-32 top-[28%]">
        {EMBERS.map((e, i) => (
          <span
            key={i}
            className="ember animate-float"
            style={
              {
                left: e.l,
                width: e.s,
                height: e.s,
                "--d": `${e.d}s`,
                "--t": `${e.t}s`,
                "--x": `${e.x}px`,
              } as CSSProperties
            }
          />
        ))}
      </div>
    </div>
  );
}