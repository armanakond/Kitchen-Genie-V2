"use client";

import { useEffect, useState } from "react";

const TOTAL = 90;
const CUES = [
  ["Look", "small golden flecks spreading across the surface"],
  ["Listen", "a steady, quiet crackle"],
  ["Smell", "toasted bread, not sharp or acrid"],
] as const;

function fmt(s: number) {
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export default function StepPreview() {
  const [left, setLeft] = useState(TOTAL);
  const [cue, setCue] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tick = setInterval(() => setLeft((l) => (l <= 1 ? TOTAL : l - 1)), 1000);
    const rotate = setInterval(() => setCue((c) => (c + 1) % CUES.length), 3000);
    return () => {
      clearInterval(tick);
      clearInterval(rotate);
    };
  }, []);

  const pct = ((TOTAL - left) / TOTAL) * 100;

  return (
    <div className="poster p-6">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-bold uppercase tracking-widest text-mute">A peek inside</p>
        <span className="rounded-full border border-line px-3 py-1 text-xs font-bold text-pri">
          Step 3 of 4
        </span>
      </div>
      <h3 className="mt-3 font-display text-3xl">Sear the first side</h3>
      <p className="mt-2 text-ink/80">
        Lay it in the dry pan, press down once, then leave it alone.
      </p>

      <div className="mt-4 rounded-md border-2 border-line p-3">
        <div className="flex items-center justify-between">
          <span className="font-display text-3xl tabular-nums">{fmt(left)}</span>
          <span className="flex items-center gap-2 text-sm font-semibold text-mute">
            <span className="h-2.5 w-2.5 rounded-full bg-ok motion-safe:animate-pulse" />
            Timer running
          </span>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded bg-line">
          <div
            className="h-full rounded bg-pri transition-[width] duration-1000 ease-linear"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <ul className="mt-4 space-y-2 text-sm">
        {CUES.map(([label, text], k) => (
          <li
            key={label}
            className={`rounded-md border-2 px-3 py-2 transition-colors duration-500 ${cue === k ? "border-pri bg-pri/10" : "border-transparent"
              }`}
          >
            <span className="font-bold text-pri">{label}: </span>
            {text}
          </li>
        ))}
      </ul>

      <p className="mt-4 rounded-md bg-bg p-3 text-sm text-mute">
        Sign up to cook this one for real, with timers, cues and a journal that remembers.
      </p>
    </div>
  );
}