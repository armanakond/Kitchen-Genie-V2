"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

type DishKind = "quesadilla" | "pasta" | "egg";

type CardData = {
  id: string;
  name: string;
  skill: string;
  minutes: number;
  ready: boolean;
  href?: string;
  dish: DishKind;
  steps: [string, string, string];
};

const CARDS: CardData[] = [
  {
    id: "quesadilla",
    name: "Crispy black bean quesadilla",
    skill: "dry-pan searing",
    minutes: 12,
    ready: true,
    href: "/cook/black-bean-quesadilla",
    dish: "quesadilla",
    steps: ["Heat test", "Listen for sizzle", "Golden flip"],
  },
  {
    id: "pasta",
    name: "Creamy garlic pasta",
    skill: "emulsifying starchy water",
    minutes: 20,
    ready: false,
    dish: "pasta",
    steps: ["Salt the water", "Save a mugful", "Whisk it silky"],
  },
  {
    id: "egg",
    name: "Crispy fried egg",
    skill: "temperature control",
    minutes: 8,
    ready: false,
    dish: "egg",
    steps: ["Warm the pan", "Watch the edges", "Lift off the heat"],
  },
];

const POS = [
  "translate(0px, 0px) rotate(0deg)",
  "translate(16px, 12px) rotate(3deg)",
  "translate(-14px, 22px) rotate(-4deg)",
];
const FLY = "translate(115%, -20px) rotate(16deg)";

function Dish({ kind, className = "" }: { kind: DishKind; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 200 140" className={className}>
      {kind === "quesadilla" && (
        <>
          <defs>
            <linearGradient id="qd-gold" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f6c445" />
              <stop offset="1" stopColor="#c8791a" />
            </linearGradient>
            <linearGradient id="qd-cheese" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffe27a" />
              <stop offset="1" stopColor="#f5b514" />
            </linearGradient>
          </defs>
          <ellipse cx="100" cy="126" rx="78" ry="7" fill="#000" opacity="0.18" />
          <ellipse cx="100" cy="96" rx="90" ry="38" fill="var(--card)" stroke="#2a1608" strokeWidth="3" />
          <ellipse cx="100" cy="96" rx="70" ry="28" fill="none" stroke="var(--line)" strokeWidth="2" />
          <path
            d="M28 96 A72 58 0 0 1 172 96 Z"
            fill="url(#qd-gold)"
            stroke="#2a1608"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path
            d="M60 90 L76 62 M86 90 L102 56 M112 90 L128 58 M138 90 L150 72"
            stroke="#7a3f0c"
            strokeWidth="6"
            strokeLinecap="round"
            opacity="0.55"
          />
          <path
            d="M44 84 A58 46 0 0 1 98 48"
            fill="none"
            stroke="#fff4c2"
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity="0.7"
          />
          <path
            d="M28 96 H172 L172 100 Q166 100 164 108 Q162 118 156 108 Q154 102 146 100 Q138 100 136 112 Q133 124 128 112 Q126 102 116 100 H92 Q84 100 82 110 Q80 120 74 110 Q72 102 64 100 Q54 100 52 108 Q50 116 44 106 Q42 100 28 100 Z"
            fill="url(#qd-cheese)"
            stroke="#2a1608"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {[
            [78, 0],
            [100, 0.9],
            [122, 1.8],
          ].map(([x, delay]) => (
            <path
              key={x}
              className="animate-steam"
              style={{ animationDelay: `${delay}s` }}
              d={`M${x} 40 q-6 -7 0 -14 q6 -7 0 -14`}
              stroke="#ffffff"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
              opacity="0.55"
            />
          ))}
        </>
      )}
      {kind === "pasta" && (
        <>
          <ellipse cx="100" cy="94" rx="82" ry="34" fill="var(--card)" stroke="var(--line)" strokeWidth="3" />
          <ellipse cx="100" cy="82" rx="62" ry="26" fill="#f1d58a" />
          <path
            d="M58 82 q42-32 84 0 q-42 24-84 0 M72 80 q28-20 56 0 q-28 16-56 0 M86 78 q14-10 28 0"
            stroke="#d9a21b"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
          />
          {[78, 96, 118, 132, 104].map((x, i) => (
            <circle key={x} cx={x} cy={70 + (i % 3) * 8} r="3" fill="var(--ok)" />
          ))}
        </>
      )}
      {kind === "egg" && (
        <>
          <circle cx="88" cy="76" r="58" fill="#2b2b33" />
          <rect x="138" y="70" width="58" height="12" rx="6" fill="#2b2b33" />
          <path
            d="M46 80 Q40 48 78 46 Q116 32 130 66 Q142 98 100 102 Q56 110 46 80Z"
            fill="#fffaf0"
            stroke="#e6c27a"
            strokeWidth="2"
            strokeDasharray="1 5"
          />
          <circle cx="88" cy="74" r="17" fill="#f5b014" />
          <circle cx="82" cy="68" r="4.5" fill="#fff" opacity="0.6" />
        </>
      )}
    </svg>
  );
}

const arrowBtn =
  "grid h-11 w-11 place-items-center rounded-full border-2 border-line bg-card/70 text-xl font-bold backdrop-blur transition hover:-translate-y-0.5 hover:border-pri";

export default function HeroDeck() {
  const [stack, setStack] = useState(CARDS);
  const [leaving, setLeaving] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function next() {
    if (leaving) return;
    setLeaving(true);
    timer.current = window.setTimeout(() => {
      setStack((s) => [...s.slice(1), s[0]!]);
      setLeaving(false);
    }, 380);
  }

  function prev() {
    if (leaving) return;
    setStack((s) => [s[s.length - 1]!, ...s.slice(0, -1)]);
  }

  const front = stack[0]!;

  return (
    <div className="relative">
      <div className="deck-float relative mx-auto h-[32rem] w-full max-w-sm">
        {stack.map((c, i) => {
          const flying = leaving && i === 0;
          const slot = leaving && i > 0 ? i - 1 : i;
          return (
            <div
              key={c.id}
              inert={i !== 0}
              onClick={i === 0 ? next : undefined}
              className={`card-pos absolute inset-0 cursor-pointer select-none ${i === 0 ? "deck-front" : ""}`}
              style={{
                transform: flying ? FLY : POS[slot],
                opacity: flying ? 0 : 1,
                zIndex: 30 - i * 10,
              }}
            >
              <article className="deck-card flex h-full flex-col p-4 text-center">
                <p className="font-display text-4xl leading-none text-pri">WANTED</p>
                <p className="text-xs font-bold uppercase tracking-widest text-mute">
                  for tonight’s dinner
                </p>

                <div className="relative mt-3 overflow-hidden rounded border-2 border-line bg-gradient-to-br from-gold/30 to-sea/20 pt-8">
                  <span className="absolute left-2 top-2 rounded bg-ink px-2 py-0.5 text-xs font-bold uppercase tracking-wider text-bg">
                    Skill level: beginner
                  </span>
                  <span className="absolute right-2 top-2 rounded bg-card/90 px-2 py-0.5 text-xs font-bold">
                    ⏱ {c.minutes} min
                  </span>
                  <Dish kind={c.dish} className="mx-auto h-32 w-auto" />
                </div>

                <h3 className="mt-3 font-display text-2xl leading-tight">{c.name}</h3>
                <p className="text-sm text-mute">Skill to master: {c.skill}</p>
                <p className="mt-1 text-xs font-bold text-pri">
                  {c.ready ? "Available now" : "Coming soon"}
                </p>

                <ol className="mt-auto grid grid-cols-3 gap-2 pt-3 text-xs font-semibold">
                  {c.steps.map((s, k) => (
                    <li key={s} className="flex items-start gap-1.5 text-left">
                      <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-pri text-onpri">
                        {k + 1}
                      </span>
                      <span className="leading-tight">{s}</span>
                    </li>
                  ))}
                </ol>
                <p className="mt-2 text-xs font-semibold text-mute">
                  Tap the card for the next recipe →
                </p>
              </article>
            </div>
          );
        })}
      </div>

      <div className="mx-auto mt-8 flex max-w-sm items-center justify-between">
        <button type="button" aria-label="Previous recipe" onClick={prev} className={arrowBtn}>
          ←
        </button>
        <div className="flex items-center gap-2" aria-hidden="true">
          {CARDS.map((c) => (
            <span
              key={c.id}
              className={`h-2.5 rounded-full transition-all ${c.id === front.id ? "w-6 bg-pri" : "w-2.5 bg-line"
                }`}
            />
          ))}
        </div>
        <button type="button" aria-label="Next recipe" onClick={next} className={arrowBtn}>
          →
        </button>
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {front.name}
      </p>
      {front.ready && front.href ? (
        <Link
          href={front.href}
          className="mx-auto mt-4 flex min-h-11 max-w-sm items-center justify-center rounded-md border-2 border-line bg-card/60 font-bold text-pri transition hover:-translate-y-0.5 hover:border-pri"
        >
          Cook this recipe →
        </Link>
      ) : (
        <p className="mx-auto mt-4 flex min-h-11 max-w-sm items-center justify-center rounded-md border-2 border-dashed border-line text-sm text-mute">
          This recipe is coming soon.
        </p>
      )}
    </div>
  );
}