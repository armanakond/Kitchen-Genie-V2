import type { ReactNode } from "react";

type P = { className?: string };

// Sticker-style palette: same in light and dark mode
export const C = {
  ink: "#2a211c",
  coral: "#ef6a45",
  red: "#c9391d",
  gold: "#f2a81d",
  cream: "#fff1d0",
  glass: "#e6f2f6",
  sea: "#3a8cc4",
  wood: "#c68642",
  woodDark: "#7a4a24",
  steel: "#cdd6dc",
  steelDark: "#8d99a3",
  pan: "#4b505c",
  green: "#4aa564",
  garlic: "#f6ecdc",
};

function Svg({ className, children, box = "0 0 48 48" }: P & { children: ReactNode; box?: string }) {
  return (
    <svg
      viewBox={box}
      className={className}
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke={C.ink}
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

/* ---------- stats and header ---------- */

export const Flame = ({ className }: P) => (
  <Svg className={className}>
    <path d="M24 4c2 8 11 12 11 22a11 11 0 0 1-22 0c0-5 3-8 5-12 1 3 2 4 4 5 1-4 2-9 2-15z" fill={C.coral} />
    <path d="M24 42a5.5 5.5 0 0 1-5.5-5.5c0-4 3.5-5 5.5-10 2 5 5.5 6 5.5 10A5.5 5.5 0 0 1 24 42z" fill={C.gold} />
  </Svg>
);

export const Star = ({ className }: P) => (
  <Svg className={className}>
    <path
      d="M24 5l5.6 11.5 12.6 1.8-9.1 8.9 2.1 12.6L24 33.9 12.8 39.8l2.1-12.6-9.1-8.9 12.6-1.8z"
      fill={C.gold}
    />
  </Svg>
);

export const Crate = ({ className }: P) => (
  <Svg className={className}>
    <rect x="18" y="4" width="12" height="11" rx="2" fill={C.cream} />
    <rect x="17" y="2.5" width="14" height="4.5" rx="1.5" fill={C.red} />
    <rect x="6" y="15" width="36" height="25" rx="2.5" fill={C.wood} />
    <path d="M6 23.5h36M6 32h36" />
    <rect x="4" y="12" width="40" height="6" rx="2" fill={C.woodDark} />
  </Svg>
);

export const Trophy = ({ className }: P) => (
  <Svg className={className}>
    <path d="M15 8h18v11a9 9 0 0 1-18 0z" fill={C.gold} />
    <path d="M15 11H8v3a6 6 0 0 0 7 5.9M33 11h7v3a6 6 0 0 1-7 5.9" />
    <path d="M24 28v7" />
    <path d="M16 41h16l-2-6H18z" fill={C.gold} />
  </Svg>
);

export const ChefHat = ({ className }: P) => (
  <Svg className={className}>
    <path
      d="M14 29a8 8 0 0 1-1-15.9A9 9 0 0 1 24 5a9 9 0 0 1 11 8.1A8 8 0 0 1 34 29z"
      fill={C.cream}
    />
    <path d="M14 29v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-9z" fill={C.cream} />
    <path d="M14 34h20" />
  </Svg>
);

export const CompassRose = ({ className }: P) => (
  <Svg className={className}>
    <circle cx="24" cy="24" r="18" fill={C.cream} />
    <path d="M24 9l6 15H18z" fill={C.coral} />
    <path d="M24 39l6-15H18z" fill={C.sea} />
    <circle cx="24" cy="24" r="2" fill={C.ink} stroke="none" />
  </Svg>
);

export const LampLogo = ({ className }: P) => (
  <Svg className={className}>
    <path d="M14 29c0-6 5-9 12-9s12 3 12 9c0 5-5 8-12 8s-12-3-12-8z" fill={C.gold} />
    <path d="M15 26C10 26 7 22 5 17c4 2 8 3 12 4z" fill={C.gold} />
    <path d="M38 25c5-1 7-5 5-10-1 3-3 5-7 6" />
    <path d="M20 21c1-5 3-7 6-7s5 2 6 7z" fill={C.gold} />
    <circle cx="26" cy="11.5" r="2.2" fill={C.gold} />
    <path d="M21 37h10l2 5H19z" fill={C.gold} />
    <path d="M4 16c-1-3 0-5 2-7 0 3 2 4 1 7z" fill={C.coral} strokeWidth="1.8" />
    <path d="M39 6v6M36 9h6" stroke={C.gold} strokeWidth="2" />
  </Svg>
);

export const Sparkle = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
    <path
      d="M12 1c1 5.5 3 8 8.5 10-5.5 2-7.5 4.5-8.5 10-1-5.5-3-8-8.5-10C9 9 11 6.5 12 1z"
      fill={C.gold}
      stroke={C.ink}
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
  </svg>
);

/* ---------- spices ---------- */

export const SaltShaker = ({ className }: P) => (
  <Svg className={className}>
    <path d="M15 18h18l2 22a3 3 0 0 1-3 3H16a3 3 0 0 1-3-3z" fill={C.glass} />
    <path d="M16 18v-6a8 6 0 0 1 16 0v6z" fill={C.steel} />
    <circle cx="21" cy="12.5" r="1" fill={C.ink} stroke="none" />
    <circle cx="27" cy="12.5" r="1" fill={C.ink} stroke="none" />
    <circle cx="24" cy="15.5" r="1" fill={C.ink} stroke="none" />
    <path d="M17 29h14" strokeWidth="2" />
  </Svg>
);

export const PepperGrinder = ({ className }: P) => (
  <Svg className={className}>
    <path d="M17 17h14l2 23a3 3 0 0 1-3 3H18a3 3 0 0 1-3-3z" fill={C.woodDark} />
    <rect x="16" y="9" width="16" height="8" rx="2.5" fill={C.wood} />
    <path d="M20 9V7a4 4 0 0 1 8 0v2" fill={C.wood} />
    <path d="M17 30h14" stroke={C.cream} strokeWidth="2" />
  </Svg>
);

export const Chilli = ({ className }: P) => (
  <Svg className={className}>
    <path d="M28 12c9 1 11 13 4 23-4 6-11 8-18 6 7-3 10-8 11-15 1-6 0-10 3-14z" fill={C.red} />
    <path d="M28 12c-1-3 1-6 5-8" stroke={C.green} strokeWidth="4" />
    <path d="M30 18c2 4 1 9-2 14" stroke={C.cream} strokeWidth="1.8" opacity=".6" />
  </Svg>
);

export const Garlic = ({ className }: P) => (
  <Svg className={className}>
    <path d="M24 10c3 5 13 8 13 19a13 11 0 0 1-26 0c0-11 10-14 13-19z" fill={C.garlic} />
    <path d="M24 10v-5" />
    <path d="M24 14v26M18 17c-4 6-5 14-3 21M30 17c4 6 5 14 3 21" strokeWidth="1.6" />
  </Svg>
);

/* ---------- ingredients ---------- */

export const Tomato = ({ className }: P) => (
  <Svg className={className}>
    <path d="M24 12c-9-3-18 3-18 14 0 9 8 16 18 16s18-7 18-16c0-11-9-17-18-14z" fill={C.red} />
    <path d="M24 12l-6 4 4-.5 2 3.5 2-3.5 4 .5z" fill={C.green} />
    <path d="M24 12V6" />
    <path d="M12 26c1-4 3-7 6-8" stroke="#fff" strokeWidth="2" opacity=".5" />
  </Svg>
);

export const Carrot = ({ className }: P) => (
  <Svg className={className}>
    <g transform="rotate(35 24 24)">
      <path d="M24 13c5 0 7 6 6 14-1 8-4 15-6 19-2-4-5-11-6-19-1-8 1-14 6-14z" fill="#f08a24" />
      <path d="M20 23h5M21 31h4" strokeWidth="2" />
      <path d="M24 13c-1-4-4-7-8-7 0 4 3 6 8 7zM24 13c1-4 4-7 8-7 0 4-3 6-8 7z" fill={C.green} />
    </g>
  </Svg>
);

export const Lemon = ({ className }: P) => (
  <Svg className={className}>
    <g transform="rotate(-25 24 24)">
      <path d="M5 24c0-8 8-14 19-14s19 6 19 14-8 14-19 14S5 32 5 24z" fill="#f6d44b" />
      <path d="M5 24H2M43 24h3" />
    </g>
    <path d="M15 21c2-3 5-4 8-4" stroke="#fff" strokeWidth="2" opacity=".6" />
  </Svg>
);

export const Mushroom = ({ className }: P) => (
  <Svg className={className}>
    <path d="M18 26h12l-1 13a3 3 0 0 1-3 3h-4a3 3 0 0 1-3-3z" fill={C.cream} />
    <path d="M5 27a19 16 0 0 1 38 0z" fill="#d6402a" />
    <circle cx="16" cy="21" r="2.4" fill={C.cream} stroke="none" />
    <circle cx="26" cy="15.5" r="3" fill={C.cream} stroke="none" />
    <circle cx="34" cy="22" r="2.2" fill={C.cream} stroke="none" />
  </Svg>
);

export const Coin = ({ className }: P) => (
  <Svg className={className}>
    <circle cx="24" cy="24" r="17" fill={C.gold} />
    <circle cx="24" cy="24" r="12" strokeWidth="1.6" />
    <text
      x="24"
      y="31"
      textAnchor="middle"
      fontSize="19"
      fontWeight="700"
      fill={C.ink}
      stroke="none"
      style={{ fontFamily: "Georgia, serif" }}
    >
      £
    </text>
  </Svg>
);

/* ---------- tools ---------- */

export const Knife = ({ className }: P) => (
  <Svg className={className}>
    <g transform="rotate(35 24 24)">
      <path d="M22 3c7 6 9 16 8 29H17c0-13 1-23 5-29z" fill={C.steel} />
      <path d="M17 32h13v10a3 3 0 0 1-3 3h-7a3 3 0 0 1-3-3z" fill={C.woodDark} />
      <circle cx="23.5" cy="37" r="1" fill={C.cream} stroke="none" />
      <circle cx="23.5" cy="42" r="1" fill={C.cream} stroke="none" />
    </g>
  </Svg>
);

export const CuttingBoard = ({ className }: P) => (
  <Svg className={className}>
    <path d="M6 14h30a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H6a3 3 0 0 1-3-3V17a3 3 0 0 1 3-3z" fill={C.wood} />
    <circle cx="35" cy="24" r="2.5" fill={C.ink} stroke="none" />
    <path d="M9 20h18M9 28h12" stroke={C.woodDark} strokeWidth="2" />
  </Svg>
);

export const WoodenSpoon = ({ className }: P) => (
  <Svg className={className}>
    <ellipse cx="24" cy="13" rx="8" ry="9" fill={C.wood} />
    <path d="M21.5 21h5l1.5 20a2.5 2.5 0 0 1-2.5 2.5h-5A2.5 2.5 0 0 1 20 41z" fill={C.wood} />
  </Svg>
);

export const TinCan = ({ className }: P) => (
  <Svg className={className}>
    <path d="M10 12h28v26a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3z" fill={C.steel} />
    <path d="M10 20h28v14H10z" fill={C.red} />
    <ellipse cx="24" cy="12" rx="14" ry="4" fill={C.steel} />
    <path d="M17 27h14" stroke={C.cream} strokeWidth="2" />
  </Svg>
);

/* ---------- pans and bowls ---------- */

export const Pan = ({ className }: P) => (
  <Svg className={className}>
    <circle cx="20" cy="24" r="14" fill={C.pan} />
    <circle cx="20" cy="24" r="9.5" fill="#363a45" />
    <path d="M33 21h11a3 3 0 0 1 0 6H33z" fill={C.wood} />
    <path d="M12 21a9 9 0 0 1 6-5" stroke="#fff" strokeWidth="2" opacity=".5" />
  </Svg>
);

export const Bowl = ({ className }: P) => (
  <Svg className={className}>
    <path d="M5 21h38c0 11-8 19-19 19S5 32 5 21z" fill={C.sea} />
    <ellipse cx="24" cy="21" rx="19" ry="4.5" fill={C.cream} />
    <path d="M11 29c2 3 5 5 9 6" stroke={C.cream} strokeWidth="2" opacity=".6" />
  </Svg>
);

export const Pot = ({ className }: P) => (
  <Svg className={className}>
    <path d="M9 21h30v17a4 4 0 0 1-4 4H13a4 4 0 0 1-4-4z" fill={C.steelDark} />
    <rect x="7" y="16" width="34" height="5" rx="2" fill={C.steel} />
    <path d="M5 26h4M39 26h4" />
    <rect x="20" y="10" width="8" height="6" rx="2" fill={C.woodDark} />
  </Svg>
);

/* ---------- log book ---------- */

export const BookQuill = ({ className }: P) => (
  <Svg className={className}>
    <path d="M3 21c6-3 14-2 21 3v19c-7-5-15-6-21-3z" fill={C.cream} />
    <path d="M45 21c-6-3-14-2-21 3v19c7-5 15-6 21-3z" fill={C.cream} />
    <path d="M8 27c4-1 8 0 11 2M8 33c4-1 8 0 11 2M29 29c3-2 7-3 11-2M29 35c3-2 7-3 11-2" strokeWidth="1.6" />
    <path d="M43 3c-8 2-14 8-15 18l3-.5c1-4 3-7 8-9-1 3-2 5-3 6 5-2 8-7 7-14.5z" fill={C.coral} />
    <path d="M28 21l-4 7" />
  </Svg>
);

/* ---------- the featured dish, drawn ---------- */

export function QuesadillaArt({ className }: P) {
  return (
    <svg
      viewBox="0 0 240 160"
      className={className}
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke={C.ink}
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* steam */}
      <g stroke={C.cream} strokeWidth="3.5" opacity=".75">
        <path className="animate-steam" d="M92 46c-7-7 7-11 0-20" />
        <path className="animate-steam" style={{ animationDelay: "-1s" }} d="M112 42c-7-7 7-11 0-20" />
        <path className="animate-steam" style={{ animationDelay: "-2s" }} d="M132 46c-7-7 7-11 0-20" />
      </g>

      {/* cast-iron skillet */}
      <path d="M190 96 232 76a6 6 0 0 1 8 5v5a6 6 0 0 1-5 6l-38 14z" fill="#23252b" />
      <ellipse cx="112" cy="102" rx="96" ry="46" fill="#2b2d33" />
      <ellipse cx="112" cy="102" rx="96" ry="46" stroke="#4a4d57" strokeWidth="2" />
      <ellipse cx="112" cy="104" rx="82" ry="36" fill="#1b1d22" />

      {/* salsa ramekin */}
      <ellipse cx="38" cy="88" rx="22" ry="10" fill="#e9e4da" />
      <ellipse cx="38" cy="85" rx="17" ry="6.5" fill="#d6402a" />

      {/* quesadilla (half-moon, cut in three) */}
      <path d="M50 110A62 42 0 0 1 174 110z" fill="#e9a840" />
      <path d="M112 110 81 72M112 110l31-38" />
      <path d="M64 104l9-16M78 104l7-12M104 104l4-12M116 104l-1-12M140 104l8-12M154 102l7-11" stroke="#9a5a1c" strokeWidth="2.5" opacity=".7" />
      <path d="M52 110q7 9 13 0t13 0 13 0 13 0 13 0 13 0 13 0 13 0 13 0" fill={C.cream} strokeWidth="2.5" />

      {/* beans and cilantro */}
      <ellipse cx="84" cy="108" rx="3.5" ry="2.5" fill={C.ink} stroke="none" />
      <ellipse cx="116" cy="109" rx="3.5" ry="2.5" fill={C.ink} stroke="none" />
      <ellipse cx="146" cy="108" rx="3.5" ry="2.5" fill={C.ink} stroke="none" />
      <path d="M100 84c4-6 10-5 11 1-5 3-9 3-11-1z" fill={C.green} strokeWidth="2" />
      <path d="M126 78c4-6 10-5 11 1-5 3-9 3-11-1z" fill={C.green} strokeWidth="2" />
      <path d="M78 92c3-5 8-4 9 1-4 2-7 2-9-1z" fill={C.green} strokeWidth="2" />

      {/* lime */}
      <path d="M170 122a16 16 0 0 1 32 0z" fill="#9bd05f" />
      <path d="M186 122v-14M176 122l5-11M196 122l-5-11" strokeWidth="1.8" stroke="#e9f6c9" />
    </svg>
  );
}