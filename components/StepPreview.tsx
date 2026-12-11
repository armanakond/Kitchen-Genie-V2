"use client";

import { useEffect, useState } from "react";

const TOTAL = 120;

function fmt(s: number) {
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export default function StepPreview() {
  const [left, setLeft] = useState(TOTAL);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setLeft((l) => (l <= 1 ? TOTAL : l - 1)), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="poster p-6">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-bold uppercase tracking-widest text-mute">A peek inside</p>
        <span className="border border-line px-2 py-1 text-xs font-bold text-pri">Step 1 of 4</span>
      </div>
      <h3 className="mt-3 font-display text-3xl">Heat the pan</h3>

      <ol className="mt-3 space-y-2">
        {[
          "Put a dry pan on medium heat",
          "Wait 2 minutes",
          "Flick a few drops of water in",
        ].map((t, k) => (
          <li key={t} className="flex gap-3">
            <span className="grid h-6 w-6 shrink-0 place-items-center bg-pri text-sm font-bold text-onpri">
              {k + 1}
            </span>
            {t}
          </li>
        ))}
      </ol>

      <div className="mt-4 flex items-center justify-between border-2 border-line p-3">
        <span className="font-display text-3xl tabular-nums">{fmt(left)}</span>
        <span className="text-sm font-semibold text-mute">Timer</span>
      </div>

      <p className="mt-3 border-2 border-ok bg-okbg p-3 font-semibold text-okink">
        <span className="block text-xs font-bold uppercase tracking-widest">You should see</span>
        The drops sizzle and boil away
      </p>

      <div className="mt-3 border-2 border-pri/60 p-3 text-sm">
        <p className="font-bold text-pri">Not working? Drops just sit there?</p>
        <p className="mt-1 text-ink/80">Pan is too cool. Wait 1 more minute, then test again.</p>
      </div>
    </div>
  );
}