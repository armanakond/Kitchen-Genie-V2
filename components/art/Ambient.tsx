import type { CSSProperties } from "react";

type P = { className?: string };
const v = (o: Record<string, string | number>) => o as unknown as CSSProperties;

// small deterministic "random" so server and client render the same thing
function rnd(i: number, n: number, seed = 1) {
  const x = Math.sin((i + 1) * 12.9898 + n * 78.233 + seed * 37.719) * 43758.5453;
  return x - Math.floor(x);
}

/* ------------------------------------------------------------------ */
/* Generic layers                                                      */
/* ------------------------------------------------------------------ */

/** Warm sparks drifting up (uses the existing .ember / .animate-float styles). */
export function Embers({ count = 14, seed = 1, className = "" }: P & { count?: number; seed?: number }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${className}`}>
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className="ember animate-float"
          style={v({
            left: `${Math.round(rnd(i, 1, seed) * 96)}%`,
            bottom: `${Math.round(rnd(i, 2, seed) * 60)}%`,
            width: 3 + Math.round(rnd(i, 3, seed) * 4),
            height: 3 + Math.round(rnd(i, 3, seed) * 4),
            "--t": `${(7 + rnd(i, 4, seed) * 7).toFixed(1)}s`,
            "--d": `${(-rnd(i, 5, seed) * 12).toFixed(1)}s`,
            "--x": `${Math.round((rnd(i, 6, seed) - 0.5) * 90)}px`,
          })}
        />
      ))}
    </div>
  );
}

/** Slowly turning map contour lines. */
export function Contours({ className = "" }: P) {
  const rings = Array.from({ length: 9 }, (_, i) => {
    const base = 28 + i * 22;
    let d = "";
    for (let k = 0; k <= 96; k++) {
      const t = (k / 96) * Math.PI * 2;
      const r = base + 7 * Math.sin(3 * t + i * 0.7) + 4 * Math.sin(5 * t + i * 1.3) + 2.5 * Math.sin(8 * t + i);
      d += `${k ? "L" : "M"}${(250 + r * Math.cos(t)).toFixed(1)} ${(250 + r * Math.sin(t) * 0.82).toFixed(1)}`;
    }
    return d + "Z";
  });
  return (
    <svg viewBox="0 0 500 500" className={className} aria-hidden="true" focusable="false" fill="none" stroke="currentColor">
      <g className="spin-slow" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
        {rings.map((d, i) => (
          <path key={i} d={d} strokeWidth="1.2" opacity={0.55 - i * 0.045} />
        ))}
      </g>
    </svg>
  );
}

/** Soft, blurred clouds drifting across. Colour comes from --cloud. */
export function SoftClouds({ className = "" }: P) {
  const clouds = [
    { top: "5%", w: "20rem", t: 120, d: -30, o: 1 },
    { top: "24%", w: "13rem", t: 160, d: -100, o: 0.8 },
    { top: "2%", w: "10rem", t: 190, d: -150, o: 0.6 },
  ];
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${className}`}>
      {clouds.map((c, i) => (
        <div
          key={i}
          className="lx-cloud absolute left-0"
          style={v({ top: c.top, width: c.w, opacity: c.o, "--t": `${c.t}s`, "--d": `${c.d}s` })}
        >
          <svg
            viewBox="0 0 200 80"
            className="w-full"
            fill="currentColor"
            style={{ color: "var(--cloud)", filter: "blur(3px)" }}
          >
            <ellipse cx="58" cy="52" rx="46" ry="19" />
            <ellipse cx="104" cy="40" rx="42" ry="28" />
            <ellipse cx="148" cy="52" rx="44" ry="19" />
            <ellipse cx="100" cy="58" rx="82" ry="15" />
          </svg>
        </div>
      ))}
    </div>
  );
}

/** A few gulls gliding past, wings flapping. */
export function Gulls({ className = "" }: P) {
  const birds = [
    { top: "12%", t: 46, d: -6, s: 1 },
    { top: "19%", t: 58, d: -30, s: 0.8 },
    { top: "8%", t: 72, d: -44, s: 0.62 },
  ];
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 z-0 overflow-hidden text-ink/55 ${className}`}>
      {birds.map((b, i) => (
        <div key={i} className="lx-glide absolute left-0" style={v({ top: b.top, "--t": `${b.t}s`, "--d": `${b.d}s` })}>
          <svg
            viewBox="0 0 40 18"
            width={40 * b.s}
            height={18 * b.s}
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          >
            <path className="lx-flap" d="M2 13C8 2 14 2 20 11C26 2 32 2 38 13" />
          </svg>
        </div>
      ))}
    </div>
  );
}

/** A distant tall ship crossing the horizon, as a quiet silhouette. */
export function FarShip({ className = "" }: P) {
  return (
    <div aria-hidden="true" className={`sail-track pointer-events-none absolute inset-x-0 z-0 h-14 ${className}`}>
      <div className="animate-sail absolute left-0 top-0" style={{ animationDuration: "120s", animationDelay: "-45s" }}>
        <svg viewBox="0 0 100 70" className="h-14 w-20 text-ink/25" fill="currentColor" stroke="currentColor">
          <path d="M8 52H92L82 62H20z" stroke="none" />
          <path d="M30 52V10M50 52V4M70 52V14" strokeWidth="1.6" fill="none" />
          <path d="M22 12Q30 16 38 12V40Q30 44 22 40z" stroke="none" />
          <path d="M40 6Q50 10 60 6V42Q50 46 40 42z" stroke="none" />
          <path d="M62 16Q70 19 78 16V40Q70 43 62 40z" stroke="none" />
        </svg>
      </div>
    </div>
  );
}

/** Twinkling glints on the water. Sits over the ocean. */
export function SeaGlints({ className = "" }: P) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-44 overflow-hidden ${className}`}>
      {Array.from({ length: 16 }, (_, i) => (
        <span
          key={i}
          className="lx-twinkle absolute h-[3px] rounded-full bg-white/70"
          style={v({
            left: `${Math.round(rnd(i, 1, 4) * 96)}%`,
            bottom: `${6 + Math.round(rnd(i, 2, 4) * 72)}px`,
            width: 10 + Math.round(rnd(i, 3, 4) * 22),
            "--t": `${(3 + rnd(i, 4, 4) * 4).toFixed(1)}s`,
            "--d": `${(-rnd(i, 5, 4) * 6).toFixed(1)}s`,
          })}
        />
      ))}
    </div>
  );
}

/** Angled shafts of warm light that sway gently. */
export function SunBeams({ className = "" }: P) {
  const rays = [
    { left: "6%", w: 120, r: 18, t: 14, d: 0 },
    { left: "24%", w: 70, r: 22, t: 17, d: -5 },
    { left: "48%", w: 150, r: 16, t: 20, d: -9 },
    { left: "72%", w: 90, r: 21, t: 15, d: -3 },
  ];
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${className}`}>
      {rays.map((r, i) => (
        <div
          key={i}
          className="lx-sway absolute -top-16 origin-top blur-md"
          style={v({
            left: r.left,
            width: r.w,
            height: "125%",
            background: "linear-gradient(to bottom, var(--beam), transparent 78%)",
            "--r": `${r.r}deg`,
            "--t": `${r.t}s`,
            "--d": `${r.d}s`,
          })}
        />
      ))}
    </div>
  );
}

/** Large soft glows that drift, like lights out of focus. */
export function Bokeh({ className = "" }: P) {
  const dots = [
    { l: "10%", t: "18%", s: 140, t2: 16, d: 0 },
    { l: "82%", t: "26%", s: 190, t2: 20, d: -6 },
    { l: "60%", t: "70%", s: 120, t2: 14, d: -3 },
    { l: "28%", t: "74%", s: 170, t2: 22, d: -9 },
  ];
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${className}`}>
      {dots.map((b, i) => (
        <span
          key={i}
          className="lx-sway absolute rounded-full blur-2xl"
          style={v({
            left: b.l,
            top: b.t,
            width: b.s,
            height: b.s,
            background: "color-mix(in srgb, var(--gold) 24%, transparent)",
            "--r": "0deg",
            "--t": `${b.t2}s`,
            "--d": `${b.d}s`,
          })}
        />
      ))}
    </div>
  );
}

/** Rings spreading out like ripples on water, plus twinkling stars and a shooting star. */
export function QuestionSky({ className = "" }: P) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${className}`}>
      <div className="absolute left-[18%] top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2">
        <span className="absolute inset-[30%] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--gold)_26%,transparent),transparent_70%)]" />
        {[0, -1.5, -3, -4.5].map((d, i) => (
          <span
            key={i}
            className="lx-ripple absolute inset-0 rounded-full border border-sea/45"
            style={v({ "--d": `${d}s` })}
          />
        ))}
      </div>

      {Array.from({ length: 22 }, (_, i) => (
        <span
          key={i}
          className="lx-twinkle absolute rounded-full"
          style={v({
            left: `${Math.round(rnd(i, 1, 7) * 98)}%`,
            top: `${Math.round(rnd(i, 2, 7) * 92)}%`,
            width: 2 + Math.round(rnd(i, 3, 7) * 2),
            height: 2 + Math.round(rnd(i, 3, 7) * 2),
            background: "var(--star)",
            "--t": `${(3 + rnd(i, 4, 7) * 4).toFixed(1)}s`,
            "--d": `${(-rnd(i, 5, 7) * 6).toFixed(1)}s`,
          })}
        />
      ))}

      <span
        className="lx-shoot absolute right-[14%] top-[10%] h-[2px] w-28 rounded-full"
        style={v({ background: "linear-gradient(to right, var(--star), transparent)", "--d": "2s" })}
      />
      <span
        className="lx-shoot absolute right-[42%] top-[4%] h-[2px] w-20 rounded-full"
        style={v({ background: "linear-gradient(to right, var(--star), transparent)", "--d": "7s" })}
      />
    </div>
  );
}

/** The sun in light mode, the moon in dark mode (uses the existing .to-light / .to-dark rules). */
export function SkyBody({ className = "" }: P) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute z-0 h-44 w-44 md:h-60 md:w-60 ${className}`}>
      {/* moon (shown in dark mode) */}
      <div className="to-light absolute inset-0">
        <svg viewBox="0 0 120 120" className="bob h-full w-full">
          <defs>
            <radialGradient id="sky-moon-glow">
              <stop offset="0" stopColor="#fff1c9" stopOpacity=".5" />
              <stop offset="1" stopColor="#fff1c9" stopOpacity="0" />
            </radialGradient>
            <mask id="sky-moon-mask">
              <rect width="120" height="120" fill="white" />
              <circle cx="74" cy="50" r="27" fill="black" />
            </mask>
          </defs>
          <circle cx="60" cy="60" r="58" fill="url(#sky-moon-glow)" />
          <circle cx="54" cy="62" r="31" fill="#fdf1c7" mask="url(#sky-moon-mask)" />
        </svg>
      </div>

      {/* sun (shown in light mode) */}
      <div className="to-dark absolute inset-0">
        <svg viewBox="0 0 120 120" className="h-full w-full">
          <defs>
            <radialGradient id="sky-sun-glow">
              <stop offset="0" stopColor="#ffd166" stopOpacity=".55" />
              <stop offset="1" stopColor="#ffd166" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="sky-sun-core" cx=".4" cy=".35">
              <stop offset="0" stopColor="#fff6c2" />
              <stop offset="1" stopColor="#f2a81d" />
            </radialGradient>
          </defs>
          <circle cx="60" cy="60" r="58" fill="url(#sky-sun-glow)" />
          <g className="spin-slow" style={{ transformBox: "fill-box", transformOrigin: "center" }} stroke="#f2a81d" strokeWidth="3.5" strokeLinecap="round">
            {Array.from({ length: 12 }, (_, i) => {
              const a = (i * 30 * Math.PI) / 180;
              return (
                <path
                  key={i}
                  d={`M${60 + 30 * Math.cos(a)} ${60 + 30 * Math.sin(a)}L${60 + 42 * Math.cos(a)} ${60 + 42 * Math.sin(a)}`}
                />
              );
            })}
          </g>
          <circle cx="60" cy="60" r="22" fill="url(#sky-sun-core)" />
        </svg>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Little animated drawings for the "For students" cards               */
/* ------------------------------------------------------------------ */

const line = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export function PerkArt({ kind, className = "" }: { kind: "cost" | "kit" | "swap"; className?: string }) {
  if (kind === "cost") {
    return (
      <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
        <g className="lx-swing">
          <path d="M24 3v7" {...line} />
          <path d="M12 18 24 10l12 8v20a3 3 0 0 1-3 3H15a3 3 0 0 1-3-3z" {...line} fill="color-mix(in srgb, var(--gold) 28%, transparent)" />
          <circle cx="24" cy="18.500" r="1.800" {...line} />
          <text x="24" y="34" textAnchor="middle" fontSize="13" fontWeight="700" fill="currentColor" style={{ fontFamily: "var(--font-fraunces), serif" }}>
            £
          </text>
        </g>
      </svg>
    );
  }
  if (kind === "kit") {
    return (
      <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
        {[10, 22, 34].map((y, i) => (
          <g key={y}>
            <rect x="7" y={y - 4} width="9" height="9" rx="2" {...line} />
            <path d={`M21 ${y + 0.5}h20`} {...line} opacity=".5" />
            <path className="lx-tick" style={v({ "--d": `${i * 0.9}s` })} d={`M9.500 ${y + 0.500}l2.300 2.600 3.600-5`} {...line} stroke="var(--ok)" />
          </g>
        ))}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <g className="lx-swap">
        <path d="M10 22a14 14 0 0 1 24-7" {...line} />
        <path d="M34 8v7h-7" {...line} />
        <path d="M38 26a14 14 0 0 1-24 7" {...line} />
        <path d="M14 40v-7h7" {...line} />
      </g>
    </svg>
  );
}