import type { CSSProperties } from "react";
import { SkyBody } from "@/components/art/Ambient";

type P = { className?: string };
const v = (o: Record<string, string | number>) => o as unknown as CSSProperties;

function rnd(i: number, n: number, seed = 1) {
  const x = Math.sin((i + 1) * 12.9898 + n * 78.233 + seed * 37.719) * 43758.5453;
  return x - Math.floor(x);
}

/* ------------------------------------------------------------------ */
/* Small ornaments                                                     */
/* ------------------------------------------------------------------ */

/** ——◆—— a fine gold rule with a diamond in the middle */
export function GoldDivider({ className = "" }: P) {
  return (
    <div aria-hidden="true" className={`flex items-center gap-3 ${className}`}>
      <span className="h-px flex-1 bg-linear-to-r from-transparent to-gold/70" />
      <span className="h-2 w-2 rotate-45 border border-gold/80 bg-gold/30" />
      <span className="h-px flex-1 bg-linear-to-l from-transparent to-gold/70" />
    </div>
  );
}

/** Soft marble veining. Static, so it costs nothing while scrolling. */
export function Marble({ className = "" }: P) {
  return (
    <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeLinecap="round">
      <path d="M-20 120C180 80 260 220 420 190s240-150 420-120 260 130 400 60" strokeWidth="1.400" opacity=".5" />
      <path d="M-20 130C190 100 270 240 430 206s236-140 410-110 262 120 390 56" strokeWidth=".7" opacity=".45" />
      <path d="M200 -10C240 120 180 220 260 330s220 80 250 210" strokeWidth="1.100" opacity=".4" />
      <path d="M210 -10C256 118 196 228 272 336s214 70 244 200" strokeWidth=".6" opacity=".4" />
      <path d="M820 -10C760 140 860 220 800 360s-120 160-60 350" strokeWidth="1.200" opacity=".45" />
      <path d="M-20 520C200 470 300 600 520 560s300-130 520-60 160 40 200 0" strokeWidth="1" opacity=".35" />
      <path d="M980 140C1040 200 1100 190 1220 260" strokeWidth=".8" opacity=".35" />
    </svg>
  );
}

/** Art-deco sunburst: fine rays and arcs spreading from the top centre. */
export function DecoFan({ className = "" }: P) {
  const rays = Array.from({ length: 25 }, (_, i) => {
    const a = (15 + i * 6.25) * (Math.PI / 180);
    return `M400 0L${(400 + 560 * Math.cos(a)).toFixed(1)} ${(560 * Math.sin(a)).toFixed(1)}`;
  }).join("");
  return (
    <svg viewBox="0 0 800 520" className={className} aria-hidden="true" focusable="false" fill="none">
      <defs>
        <radialGradient id="deco-fade" gradientUnits="userSpaceOnUse" cx="400" cy="0" r="540">
          <stop offset="0" stopColor="#e6c677" stopOpacity=".42" />
          <stop offset=".6" stopColor="#e6c677" stopOpacity=".12" />
          <stop offset="1" stopColor="#e6c677" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g stroke="url(#deco-fade)" strokeWidth="1">
        <path d={rays} />
        <path d="M130 0A270 270 0 0 0 670 0" />
        <path d="M70 0A330 330 0 0 0 730 0" />
        <path d="M10 0A390 390 0 0 0 790 0" />
        <path d="M190 0A210 210 0 0 0 610 0" />
      </g>
    </svg>
  );
}

/** A few specks of gold dust. Most are still; a handful twinkle. */
export function Dust({ count = 20, seed = 1, className = "" }: P & { count?: number; seed?: number }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${className}`}>
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className={`absolute rounded-full ${i % 5 === 0 ? "lx-twinkle" : ""}`}
          style={v({
            left: `${Math.round(rnd(i, 1, seed) * 99)}%`,
            top: `${Math.round(rnd(i, 2, seed) * 80)}%`,
            width: 1.5 + rnd(i, 3, seed) * 1.8,
            height: 1.5 + rnd(i, 3, seed) * 1.8,
            background: "var(--star)",
            opacity: 0.35 + rnd(i, 4, seed) * 0.4,
            "--t": `${(4 + rnd(i, 5, seed) * 4).toFixed(1)}s`,
            "--d": `${(-rnd(i, 6, seed) * 6).toFixed(1)}s`,
          })}
        />
      ))}
    </div>
  );
}

/** Thin, delicate constellations. */
export function Constellation({ shape = "w", className = "" }: P & { shape?: "w" | "belt" | "arc" }) {
  const sets: Record<string, [number, number][]> = {
    w: [[4, 14], [34, 56], [70, 30], [106, 66], [146, 22]],
    belt: [[6, 62], [40, 48], [72, 36], [104, 26], [136, 12], [30, 14], [104, 70]],
    arc: [[4, 60], [36, 36], [74, 22], [114, 26], [150, 46]],
  };
  const pts = sets[shape];
  const lines = shape === "belt" ? [[0, 1], [1, 2], [2, 3], [3, 4], [5, 1], [6, 3]] : pts.slice(1).map((_, i) => [i, i + 1]);
  return (
    <svg viewBox="0 0 160 84" className={className} aria-hidden="true" focusable="false" style={{ color: "var(--star)" }}>
      <g stroke="currentColor" strokeWidth=".8" strokeOpacity=".45" fill="none">
        {lines.map(([a, b], i) => (
          <path key={i} d={`M${pts[a].join(" ")}L${pts[b].join(" ")}`} />
        ))}
      </g>
      {pts.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="5" fill="currentColor" opacity=".12" />
          <circle cx={x} cy={y} r={i % 3 === 0 ? 2.2 : 1.6} fill="currentColor" className={i === 2 ? "lx-twinkle" : undefined} />
        </g>
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Section backdrops                                                   */
/* ------------------------------------------------------------------ */

/* ---------- moonlit coast ---------- */

function pines(list: [number, number, number][]) {
  return list
    .map(([x, y, h]) => {
      const a = h * 0.16, b = h * 0.22, c = h * 0.28;
      return `M${x} ${y - h}L${x + a} ${y - h * 0.62}H${x - a}zM${x} ${y - h * 0.78}L${x + b} ${y - h * 0.32}H${x - b}zM${x} ${y - h * 0.5}L${x + c} ${y}H${x - c}z`;
    })
    .join("");
}

function houses(list: [number, number, number, number][]) {
  let body = "", roof = "", win = "";
  for (const [x, y, w, h] of list) {
    body += `M${x} ${y}v${-h}h${w}v${h}z`;
    roof += `M${x - 2} ${y - h}L${x + w / 2} ${y - h - w * 0.45}L${x + w + 2} ${y - h}z`;
    win += `M${x + w * 0.25} ${y - h * 0.62}h2.400M${x + w * 0.62} ${y - h * 0.62}h2.400`;
  }
  return { body, roof, win };
}

/** Left cliff: pines on top, a lit harbour village and a pier with a lantern. */
export function CoastLeft({ className = "" }: P) {
  const hs = houses([[110, 330, 34, 22], [150, 334, 28, 18], [184, 330, 38, 26], [228, 334, 28, 18], [262, 330, 34, 22], [302, 334, 26, 16]]);
  return (
    <svg viewBox="0 0 520 420" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="cl-rock" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--cliff-b)" />
          <stop offset="1" stopColor="var(--cliff-a)" />
        </linearGradient>
        <radialGradient id="cl-lantern">
          <stop offset="0" stopColor="#ffd88a" stopOpacity=".9" />
          <stop offset="1" stopColor="#ffd88a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d="M0 420V150C30 120 70 110 110 124c30 10 40 26 70 26 40 0 60 26 90 42 30 16 60 38 90 58 30 20 60 50 90 80 20 20 50 42 70 62V420z" fill="url(#cl-rock)" />
      <path d="M0 150C30 120 70 110 110 124c30 10 40 26 70 26 40 0 60 26 90 42 30 16 60 38 90 58" fill="none" stroke="var(--cliff-hi)" strokeOpacity=".55" strokeWidth="1.600" />
      <path d="M120 150 200 156 280 200 330 236 240 214 160 170z" fill="var(--cliff-hi)" opacity=".07" />
      <path d="M0 220 70 190 150 250 90 300 0 300z" fill="var(--cliff-hi)" opacity=".05" />
      <path d="M40 160V300M96 140V280M170 160V300M240 200V300" stroke="var(--cliff-hi)" strokeOpacity=".07" strokeWidth="2" />
      <path d={pines([[12, 150, 50], [34, 142, 62], [58, 138, 46], [82, 134, 58], [106, 134, 42], [130, 148, 34], [152, 150, 44], [176, 154, 30], [210, 168, 26]])} fill="var(--cliff-a)" />
      <ellipse cx="220" cy="338" rx="170" ry="26" fill="url(#cl-lantern)" opacity=".35" />
      <path d="M92 312H340V338H92z" fill="var(--cliff-b)" />
      <path d={hs.body} fill="var(--cliff-b)" stroke="var(--cliff-hi)" strokeOpacity=".25" strokeWidth="1" />
      <path d={hs.roof} fill="var(--cliff-hi)" fillOpacity=".4" />
      <path d={hs.win} stroke="#ffd27a" strokeWidth="5" fill="none" className="lx-twinkle" style={{ ["--t" as string]: "7s" }} />
      <path d="M340 330H432M350 330v14M392 330v14" stroke="var(--cliff-a)" strokeWidth="4" />
      <circle cx="432" cy="320" r="20" fill="url(#cl-lantern)" className="lx-twinkle" style={{ ["--t" as string]: "5s" }} />
      <circle cx="432" cy="320" r="3.500" fill="#ffe6b0" />
      <path d="M432 323v8" stroke="var(--cliff-a)" strokeWidth="2.400" />
      <ellipse cx="470" cy="406" rx="26" ry="9" fill="var(--cliff-a)" />
      <ellipse cx="500" cy="414" rx="18" ry="7" fill="var(--cliff-b)" />
    </svg>
  );
}

/** Right cliff: a lighthouse whose beam sweeps out over the water. */
export function CoastRight({ className = "" }: P) {
  return (
    <svg viewBox="0 0 520 440" className={className} aria-hidden="true" focusable="false" overflow="visible">
      <defs>
        <linearGradient id="cr-rock" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--cliff-b)" />
          <stop offset="1" stopColor="var(--cliff-a)" />
        </linearGradient>
        <linearGradient id="cr-beam" gradientUnits="userSpaceOnUse" x1="436" y1="0" x2="-420" y2="0">
          <stop offset="0" stopColor="#ffe9a8" stopOpacity=".6" />
          <stop offset="1" stopColor="#ffe9a8" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="cr-lamp">
          <stop offset="0" stopColor="#fff2c0" stopOpacity=".95" />
          <stop offset="1" stopColor="#ffd070" stopOpacity="0" />
        </radialGradient>
      </defs>
      <polygon points="436,30 -420,-40 -420,120" fill="url(#cr-beam)" className="lx-beam" />
      <path d="M520 440V150C490 130 450 128 420 140c-30 12-48 10-80 30-40 26-60 56-90 92-30 36-60 68-100 104-20 20-50 40-90 54z" fill="url(#cr-rock)" />
      <path d="M520 150C490 130 450 128 420 140c-30 12-48 10-80 30-40 26-60 56-90 92" fill="none" stroke="var(--cliff-hi)" strokeOpacity=".55" strokeWidth="1.600" />
      <path d="M500 180 430 200 360 250 330 320 420 280 500 250z" fill="var(--cliff-hi)" opacity=".06" />
      <path d="M470 160V420M410 190V400M340 250V380" stroke="var(--cliff-hi)" strokeOpacity=".07" strokeWidth="2" />
      <path d={pines([[506, 152, 60], [482, 148, 46], [460, 150, 36], [392, 160, 40], [370, 168, 32], [348, 176, 28]])} fill="var(--cliff-a)" />
      <g transform="translate(436 152) scale(1.25) translate(-436 -152)">
        <path d="M426 152 432 70h8l6 82z" fill="#e6dfce" />
        <path d="M428 112h16v10h-17z" fill="#b8473c" />
        <path d="M424 68h24v6h-24z" fill="var(--cliff-a)" />
        <rect x="428" y="46" width="16" height="22" fill="#ffe6a0" />
        <path d="M424 46 436 30 448 46z" fill="var(--cliff-a)" />
        <circle cx="436" cy="57" r="26" fill="url(#cr-lamp)" className="lx-twinkle" style={{ ["--t" as string]: "5s" }} />
        <path d="M458 152v-24h32v24z" fill="#cfc7b6" />
        <path d="M455 128 474 112 493 128z" fill="#7d3430" />
        <path d="M468 140h4M480 140h4" stroke="#ffd27a" strokeWidth="3" />
      </g>
      <ellipse cx="86" cy="428" rx="30" ry="10" fill="var(--cliff-a)" />
    </svg>
  );
}

function NightCloud({ className = "" }: P) {
  return (
    <svg viewBox="0 0 300 100" className={className} aria-hidden="true" focusable="false" style={{ fill: "color-mix(in srgb, var(--sea) 30%, var(--sky-mid))", opacity: 0.55 }}>
      <ellipse cx="70" cy="64" rx="64" ry="24" />
      <ellipse cx="130" cy="46" rx="62" ry="34" />
      <ellipse cx="200" cy="58" rx="64" ry="28" />
      <ellipse cx="150" cy="72" rx="130" ry="20" />
    </svg>
  );
}

/** Sign up: a quiet moonlit coast under a warm chandelier glow with fine gold rays. */
export function NightLuxe() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 hidden overflow-hidden md:block">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_50%_at_50%_0%,color-mix(in_srgb,var(--gold)_20%,transparent),transparent_72%)]" />
      <DecoFan className="absolute left-1/2 top-0 w-[72rem] max-w-none -translate-x-1/2" />
      <Dust count={22} seed={5} />
      <Constellation shape="w" className="absolute left-[7%] top-[10%] w-44" />
      <Constellation shape="belt" className="absolute left-[20%] top-[36%] w-40 opacity-80" />
      <Constellation shape="arc" className="absolute right-[24%] top-[26%] w-36 opacity-70" />
      <SkyBody className="right-[6%] top-[3%]" />

      <NightCloud className="absolute -left-12 bottom-[24%] w-96" />
      <NightCloud className="absolute -right-10 bottom-[28%] w-[28rem]" />

      {/* calm water between the headlands */}
      <div className="absolute inset-x-0 bottom-[6.5rem] h-[16%] bg-linear-to-b from-transparent to-[color-mix(in_srgb,var(--sea)_16%,var(--sky-bot))]" />
      <svg viewBox="0 0 140 36" className="absolute bottom-[7.4rem] left-[28%] w-36" focusable="false" style={{ fill: "var(--cliff-b)", opacity: 0.8 }}>
        <path d="M0 36C20 10 50 2 80 14c20 8 40 14 60 22z" />
      </svg>
      <span className="absolute bottom-[6.9rem] left-[36%] h-2.5 w-10 rounded-full" style={{ background: "var(--cliff-a)" }} />
      <span className="absolute bottom-[6.8rem] right-[31%] h-3 w-14 rounded-full" style={{ background: "var(--cliff-a)" }} />

      <CoastLeft className="absolute bottom-[6.5rem] left-0 w-[26vw] min-w-[18rem] max-w-[28rem]" />
      <CoastRight className="absolute bottom-[6.5rem] right-0 w-[26vw] min-w-[18rem] max-w-[30rem]" />
    </div>
  );
}

/** Questions: calm, with fine constellations, a slow ripple and gold dust. */
export function LuxFaqBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_20%_50%,color-mix(in_srgb,var(--gold)_10%,transparent),transparent_70%)]" />
      <div className="absolute left-[18%] top-1/2 hidden h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 md:block">
        {[0, -2.6, -5.2].map((d, i) => (
          <span key={i} className="lx-ripple absolute inset-0 rounded-full border border-gold/30" style={v({ "--d": `${d}s` })} />
        ))}
      </div>
      <Dust count={16} seed={8} className="hidden md:block" />
      <Constellation shape="w" className="absolute right-[7%] top-[10%] hidden w-40 md:block" />
      <Constellation shape="arc" className="absolute bottom-[12%] right-[12%] hidden w-36 opacity-70 md:block" />
      <span
        className="lx-shoot absolute right-[30%] top-[8%] hidden h-px w-24 md:block"
        style={v({ background: "linear-gradient(to right, var(--star), transparent)", "--d": "3s" })}
      />
    </div>
  );
}

/** How it works: marble veining and a little warm dust. */
export function LuxHowBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <Marble className="absolute inset-0 h-full w-full text-gold/25" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_80%_20%,color-mix(in_srgb,var(--gold)_10%,transparent),transparent_70%)]" />
      <Dust count={14} seed={2} className="hidden md:block" />
    </div>
  );
}