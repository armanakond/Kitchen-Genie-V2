"use client";

import { useState } from "react";
import Link from "next/link";

const cues = [
  {
    label: "Pan heat",
    question:
      "The pan has been on a medium heat for two minutes. You flick in a few drops of water. What do you see?",
    options: [
      {
        text: "The drops sizzle and boil away in a couple of seconds",
        right: true,
        why: "That’s the sweet spot. The pan is well above boiling point, hot enough to toast a tortilla, but cool enough for the cheese to melt before the outside burns.",
      },
      {
        text: "The drops bead up and skate around like they’re floating",
        right: false,
        why: "That’s the Leidenfrost effect. Above roughly 190 °C (it varies by pan), each drop rides on a cushion of its own steam. It’s great for searing steak, but a quesadilla would burn before the cheese melts. Turn the heat down and wait.",
      },
      {
        text: "The drops just sit there and slowly bubble",
        right: false,
        why: "The pan is barely at boiling point, so the tortilla would warm through and turn leathery instead of toasting. Give it another minute.",
      },
    ],
  },
  {
    label: "Sound",
    question: "You lay the quesadilla in the pan. What should you hear?",
    options: [
      {
        text: "A steady, quiet crackle",
        right: true,
        why: "Steady crackling means moisture is cooking off evenly while the surface toasts.",
      },
      {
        text: "Loud spitting and popping",
        right: false,
        why: "That usually means the pan is too hot, or the filling is wet. Turn the heat down a notch.",
      },
      {
        text: "Almost nothing",
        right: false,
        why: "Silence means the pan is too cool, so the tortilla is warming instead of crisping. Turn the heat up slightly and give it time.",
      },
    ],
  },
  {
    label: "Melt check",
    question: "How can you tell the cheese has melted without cutting it open?",
    options: [
      {
        text: "Cheese bubbles at the seam and it gives a little when pressed",
        right: true,
        why: "Visible bubbling at the seam, plus a slight give, shows the cheese has melted all the way through.",
      },
      {
        text: "After exactly three minutes, whatever it looks like",
        right: false,
        why: "Hobs and pans vary a lot, so use time as a guide and then check with your eyes.",
      },
      {
        text: "When the top turns dark brown",
        right: false,
        why: "Browning shows the outside has toasted, not what’s happening inside. Check the seam instead.",
      },
    ],
  },
];

export default function TryIt() {
  const [cue, setCue] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);

  const c = cues[cue]!;
  const chosen = picked === null ? null : c.options[picked]!;

  function another() {
    setCue((k) => (k + 1) % cues.length);
    setPicked(null);
  }

  return (
    <div className="poster p-6">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-bold uppercase tracking-widest text-mute">Try one yourself</p>
        <span className="rounded-full border border-line px-3 py-1 text-xs font-bold text-pri">
          {c.label} · {cue + 1} of {cues.length}
        </span>
      </div>

      <h3 className="mt-3 font-display text-2xl leading-snug">{c.question}</h3>

      <div className="mt-4 space-y-2">
        {c.options.map((o, k) => {
          const on = picked === k;
          const style = on
            ? o.right
              ? "border-ok bg-okbg text-okink"
              : "border-pri bg-pri/10"
            : "border-line hover:border-pri";
          return (
            <button
              key={o.text}
              type="button"
              aria-pressed={on}
              onClick={() => setPicked(k)}
              className={`min-h-12 w-full rounded-md border-2 p-3 text-left transition ${style}`}
            >
              {o.text}
            </button>
          );
        })}
      </div>

      <div role="status" className="mt-4 min-h-28 rounded-md bg-bg p-3">
        {chosen ? (
          <>
            <p>
              <b>{chosen.right ? "Correct. " : "Not quite. "}</b>
              {chosen.why}
            </p>
            {chosen.right && (
              <Link
                href="/cook/black-bean-quesadilla"
                className="mt-2 inline-flex min-h-11 items-center font-bold text-pri underline"
              >
                Cook the full recipe as a guest →
              </Link>
            )}
          </>
        ) : (
          <p className="text-mute">Pick an answer to see why.</p>
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => setPicked(null)}
          disabled={picked === null}
          className="min-h-11 rounded-md border-2 border-line px-4 font-semibold transition hover:border-pri disabled:opacity-40"
        >
          Reset
        </button>
        <button
          type="button"
          onClick={another}
          className="min-h-11 rounded-md bg-pri px-4 font-bold text-onpri transition hover:-translate-y-0.5"
        >
          Try another cue →
        </button>
      </div>
    </div>
  );
}