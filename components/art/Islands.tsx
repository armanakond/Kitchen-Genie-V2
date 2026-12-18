import type { ReactNode } from "react";

type P = { className?: string; id: string };

function Palm({ x, y, s = 1, lean = 0 }: { x: number; y: number; s?: number; lean?: number }) {
  const fronds = [-160, -122, -84, -46, -8, 28, 64];
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${lean})`}>
      <path d="M0 0C-5 -18 4 -38 -3 -62" stroke="#6b4526" strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M-1 -2C-4 -18 5 -36 -1 -60" stroke="#9a6b3a" strokeWidth="2" strokeLinecap="round" fill="none" />
      <g transform="translate(-3 -62)">
        {fronds.map((a, i) => (
          <path
            key={i}
            transform={`rotate(${a})`}
            d="M0 0C12 -13 31 -12 44 3C31 -4 13 -2 0 0z"
            fill={i % 2 ? "#3f8f3d" : "#58ab47"}
          />
        ))}
        <circle cx="-3" cy="4" r="3.600" fill="#5a3a1c" />
        <circle cx="4" cy="6" r="3.400" fill="#6b4526" />
      </g>
    </g>
  );
}

export function Padlock({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 28" className={className} aria-hidden="true" focusable="false">
      <path d="M6.500 12V8.500a5.500 5.500 0 0 1 11 0V12" fill="none" stroke="#d9a21b" strokeWidth="2.600" strokeLinecap="round" />
      <rect x="3" y="12" width="18" height="14" rx="3" fill="#f2b63a" stroke="#8a5a10" strokeWidth="1.600" />
      <circle cx="12" cy="19" r="2.200" fill="#8a5a10" />
    </svg>
  );
}

function Base({ id, children }: { id: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 300 230" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={`${id}glow`}>
          <stop offset="0" stopColor="#6ff0dc" stopOpacity=".5" />
          <stop offset="1" stopColor="#6ff0dc" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}sand`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3de9f" />
          <stop offset="1" stopColor="#c9a65a" />
        </linearGradient>
        <linearGradient id={`${id}grass`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#92c557" />
          <stop offset="1" stopColor="#3d7c3a" />
        </linearGradient>
        <linearGradient id={`${id}rock`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#aab2b6" />
          <stop offset="1" stopColor="#5a646b" />
        </linearGradient>
        <linearGradient id={`${id}water`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#58d2c6" />
          <stop offset="1" stopColor="#1f7d92" />
        </linearGradient>
        <radialGradient id={`${id}fire`} cx=".5" cy=".8">
          <stop offset="0" stopColor="#fff2a0" />
          <stop offset=".5" stopColor="#ffa93a" />
          <stop offset="1" stopColor="#e8431c" />
        </radialGradient>
      </defs>

      {/* water glow, shallows, sand, grass */}
      <ellipse cx="150" cy="170" rx="144" ry="44" fill={`url(#${id}glow)`} />
      <ellipse cx="150" cy="168" rx="124" ry="35" fill="#2a95a3" opacity=".55" />
      <ellipse cx="150" cy="166" rx="112" ry="29" fill="#4fc7c2" opacity=".5" />
      <path d="M42 160C48 134 108 126 150 126s102 8 108 34c-16 25-198 26-216 0z" fill={`url(#${id}sand)`} />
      <path d="M42 160c18 26 200 25 216 0" fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="2.400" />
      <path d="M60 152c6-40 50-56 90-54s84 14 90 54c-18 16-162 16-180 0z" fill={`url(#${id}grass)`} />
      <path d="M86 128c16-14 40-18 60-17 22-1 44 5 58 17-24-8-44-10-62-9-20-1-38 2-56 9z" fill="#b6dc78" opacity=".45" />
      {children}
    </svg>
  );
}

const Flames = ({ id, x, y, s = 1 }: { id: string; x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx="0" cy="0" rx="34" ry="12" fill="#ffb347" opacity=".25" />
    <path d="M-22 4C-26-14-14-20-18-34c12 6 18 14 16 26 4-8 10-14 8-26C8-24 20-10 14 4z" fill={`url(#${id}fire)`} />
    <path d="M2 4C-2-6 6-12 2-22c8 4 12 10 8 18 2-4 8-6 6-14 8 8 8 16 4 22z" fill="#ffe27a" opacity=".9" />
  </g>
);

const Steam = ({ x, y, h = 40, o = 0.45 }: { x: number; y: number; h?: number; o?: number }) => (
  <g stroke="#fff" strokeOpacity={o} strokeWidth="3.500" strokeLinecap="round" fill="none">
    <path d={`M${x} ${y}c-10-${h / 4} 10-${h / 2.200} 0-${h / 1.300}`} />
    <path d={`M${x + 10} ${y + 4}c-10-${h / 4} 10-${h / 2.400} 0-${h / 1.500}`} opacity=".7" />
    <path d={`M${x - 10} ${y + 4}c-10-${h / 4} 10-${h / 2.400} 0-${h / 1.500}`} opacity=".7" />
  </g>
);

/* 1. Dry-pan searing: campfire with a skillet, a flag on a rock */
export function IslandSkillet({ className, id }: P) {
  return (
    <div className={`relative ${className ?? ""}`}>
      <Base id={id}>
        <path d="M66 138 82 110l24 6 10 22z" fill={`url(#${id}rock)`} />
        <path d="M82 110l24 6-4 8-22-4z" fill="#d1d7da" opacity=".5" />
        <path d="M94 114V70" stroke="#6b4a2a" strokeWidth="3.200" strokeLinecap="round" />
        <path d="M94 72l30 7-30 10z" fill="#f4c334" />
        <Palm x={64} y={146} s={0.62} lean={-8} />
        <Palm x={232} y={144} s={0.85} lean={8} />
        <Steam x={150} y={74} h={46} o={0.4} />
        <Flames id={id} x={150} y={146} s={1.900} />
        <path d="M120 146 180 154M122 154 178 144" stroke="#5a3a1c" strokeWidth="6.500" strokeLinecap="round" />
        <path d="M176 114 212 100" stroke="#25272c" strokeWidth="7.500" strokeLinecap="round" />
        <ellipse cx="150" cy="118" rx="33" ry="11" fill="#2a2d33" />
        <ellipse cx="150" cy="116" rx="28" ry="8" fill="#17181c" />
        <circle cx="140" cy="116" r="3" fill="#e98b2c" />
        <circle cx="152" cy="117" r="3.200" fill="#c5651e" />
        <circle cx="161" cy="115" r="2.600" fill="#f2b04a" />
        <path d="M122 114c6-5 16-8 26-8" stroke="#fff" strokeOpacity=".25" strokeWidth="2" fill="none" />
        <ellipse cx="236" cy="156" rx="10" ry="5" fill={`url(#${id}rock)`} />
      </Base>
    </div>
  );
}

/* 2. Simmering bay: a lagoon, a cauldron over a fire, plenty of steam */
export function IslandBay({ className, id }: P) {
  return (
    <div className={`relative ${className ?? ""}`}>
      <Base id={id}>
        <Palm x={70} y={148} s={0.7} lean={-8} />
        <Palm x={246} y={140} s={0.6} lean={10} />
        <ellipse cx="136" cy="136" rx="64" ry="21" fill="#7b878d" />
        <ellipse cx="136" cy="134" rx="58" ry="17" fill={`url(#${id}water)`} />
        <ellipse cx="128" cy="132" rx="36" ry="8" fill="#9ff0e6" opacity=".35" />
        <Steam x={120} y={110} h={52} o={0.35} />
        <ellipse cx="206" cy="148" rx="30" ry="9" fill="#6b757b" />
        <Flames id={id} x={206} y={150} s={0.8} />
        <path d="M182 104h48c6 24-6 42-24 42s-30-18-24-42z" fill="#24262c" />
        <path d="M192 144l-3 8M220 144l3 8" stroke="#24262c" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="206" cy="104" rx="24" ry="6.500" fill="#3a3d45" />
        <ellipse cx="206" cy="104" rx="20" ry="4.500" fill="#4ed0c0" />
        <path d="M181 108c-8 0-8 8 0 8M231 108c8 0 8 8 0 8" stroke="#3a3d45" strokeWidth="3" fill="none" strokeLinecap="round" />
        <Steam x={206} y={96} h={66} o={0.5} />
        <ellipse cx="62" cy="158" rx="9" ry="4.500" fill={`url(#${id}rock)`} />
      </Base>
      <Padlock className="absolute bottom-[4%] right-[10%] h-7 w-6" />
    </div>
  );
}

/* 3. Blade reef: rocks, a knife stuck in a chopping board */
export function IslandReef({ className, id }: P) {
  return (
    <div className={`relative ${className ?? ""}`}>
      <Base id={id}>
        <path d="M70 146 100 88l22 20 28-42 30 46 26-22 32 56z" fill={`url(#${id}rock)`} />
        <path d="M100 88l22 20-12 38-40 0z" fill="#fff" opacity=".12" />
        <path d="M150 66l30 46-20 34-24-34z" fill="#3c464d" opacity=".35" />
        <path d="M64 152c10-12 30-16 46-14l-8 14zM196 150c14-14 34-14 48-4l-6 10z" fill={`url(#${id}grass)`} />
        <Palm x={66} y={152} s={0.65} lean={-6} />
        <Palm x={240} y={150} s={0.75} lean={9} />
        <g transform="rotate(-8 150 142)">
          <rect x="108" y="130" width="82" height="26" rx="4" fill="#c58a4a" />
          <path d="M114 138h66M114 146h50" stroke="#8d5c28" strokeWidth="1.800" opacity=".7" />
          <path d="M140 132 190 98l4 6-44 34z" fill="#dfe6ea" stroke="#9aa6ad" strokeWidth="1.200" />
          <path d="M132 142l12-12 8 7-10 12z" fill="#5a3a1c" />
          <circle cx="140" cy="138" r="1.400" fill="#e9d9b8" />
        </g>
      </Base>
      <Padlock className="absolute bottom-[4%] right-[10%] h-7 w-6" />
    </div>
  );
}