"use client";

import { useState } from "react";
import Link from "next/link";

const question =
  "The pan has been on medium for two minutes. You flick in a few drops of water. What tells you it’s ready?";

const options = [
  {
    text: "The drops skitter around and vanish within seconds",
    right: true,
    feedback:
      "Water vanishing that fast means the surface is well above boiling point, which is hot enough to toast.",
  },
  {
    text: "The drops sit there and slowly bubble away",
    right: false,
    feedback:
      "Slow bubbling means the pan is only just above boiling, so a tortilla would warm through rather than toast.",
  },
  {
    text: "Nothing happens at all",
    right: false,
    feedback: "Drops that sit there with no sizzle mean the pan is still cold, so keep waiting.",
  },
];

export default function TryIt() {
  const [picked, setPicked] = useState<number | null>(null);
  const chosen = picked === null ? null : options[picked];

  return (
    <div className="poster p-6">
      <p className="text-sm font-bold uppercase tracking-widest text-mute">Try one yourself</p>
      <h3 className="mt-1 font-display text-2xl">{question}</h3>
      <div className="mt-4 space-y-2">
        {options.map((o, k) => {
          const showRight = picked !== null && o.right;
          const showWrong = picked === k && !o.right;
          return (
            <button
              key={o.text}
              type="button"
              disabled={picked !== null}
              onClick={() => setPicked(k)}
              className={`min-h-12 w-full rounded-md border-2 p-3 text-left ${showRight ? "border-ok bg-okbg text-okink" : showWrong ? "border-pri" : "border-line"
                }`}
            >
              {o.text}
            </button>
          );
        })}
      </div>
      {chosen && (
        <div role="status" className="mt-4 rounded-md bg-bg p-3">
          <p>
            <b>{chosen.right ? "Correct. " : "Not quite. "}</b>
            {chosen.feedback}
          </p>
          <Link
            href="/cook/black-bean-quesadilla"
            className="mt-2 inline-flex min-h-11 items-center font-bold text-pri underline"
          >
            Cook the full recipe as a guest
          </Link>
        </div>
      )}
    </div>
  );
}