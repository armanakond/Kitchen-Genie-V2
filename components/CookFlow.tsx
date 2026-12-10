"use client";

import { useEffect, useState, useTransition } from "react";
import Link from "next/link";
import type { Recipe } from "@/lib/recipe-schema";
import { saveAttempt } from "@/app/actions/attempts";

type Stage = "prep" | "cook" | "reflect";
type Hints = "guided" | "solo";

const DEFAULT_REFLECT = [
  {
    check: "It turned out the way the recipe describes",
    tip: "Re-read the cues for each step and compare them with what you saw.",
  },
];

function pounds(pence: number) {
  return `£${(pence / 100).toFixed(2)}`;
}

function fmt(s: number) {
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function Timer({ seconds }: { seconds: number }) {
  const [left, setLeft] = useState(seconds);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => {
      setLeft((l) => {
        if (l <= 1) {
          clearInterval(t);
          setRunning(false);
          return 0;
        }
        return l - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [running]);

  return (
    <div className="mt-4 flex items-center justify-between gap-3 rounded-md border-2 border-line p-3">
      <span className="font-display text-3xl">
        {left === 0 ? "Time’s up. Check it now." : fmt(left)}
      </span>
      <button
        type="button"
        onClick={() => {
          if (left === 0) setLeft(seconds);
          setRunning((r) => !r);
        }}
        className="min-h-11 shrink-0 rounded-md border-2 border-line px-4 font-semibold"
      >
        {running ? "Pause" : left === 0 ? "Restart" : "Start timer"}
      </button>
    </div>
  );
}

export default function CookFlow({ recipe, signedIn }: { recipe: Recipe; signedIn: boolean }) {
  const { steps, ingredients, equipment } = recipe.data;
  const reflect = recipe.data.reflect ?? DEFAULT_REFLECT;

  const [stage, setStage] = useState<Stage>("prep");
  const [have, setHave] = useState<Record<string, boolean>>({});
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [hints, setHints] = useState<Hints>("guided");
  const [peek, setPeek] = useState(false);
  const [ticks, setTicks] = useState<Record<number, boolean>>({});
  const [notes, setNotes] = useState("");
  const [result, setResult] = useState<null | "saved" | "local">(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const total = ingredients.reduce((n, x) => n + x.costPence, 0);
  const allHave = ingredients.every((x) => have[x.id]);

  function go(next: number) {
    setI(next);
    setPeek(false);
    window.scrollTo(0, 0);
  }

  function restart() {
    setI(0);
    setPeek(false);
    setAnswers({});
    setTicks({});
    setNotes("");
    setResult(null);
    setError(null);
    setStage("cook");
    window.scrollTo(0, 0);
  }

  const submit = () => {
    setError(null);
    startTransition(async () => {
      const res = await saveAttempt({
        recipeId: recipe.id,
        hints,
        checks: reflect.map((r, k) => ({ check: r.check, passed: !!ticks[k], tip: r.tip })),
        notes: notes.trim() || undefined,
      });
      if (res.ok) setResult("saved");
      else setError(res.error);
    });
  };

  const back = (
    <Link href={signedIn ? "/dashboard" : "/"} className="inline-flex min-h-11 items-center font-semibold text-pri">
      ← {signedIn ? "Dashboard" : "Home"}
    </Link>
  );

  if (stage === "prep") {
    return (
      <main className="mx-auto max-w-2xl px-4 py-6">
        {back}
        <section className="poster mt-2 p-5 text-center">
          <p className="font-display text-4xl text-pri">WANTED</p>
          <h1 className="mt-1 font-display text-3xl">{recipe.name}</h1>
          <p className="mt-1 text-mute">Skill to master: {recipe.skill}</p>
          <ul className="mt-4 flex flex-wrap justify-center gap-2 text-sm font-semibold">
            <li className="rounded-full border border-line px-3 py-1">{pounds(total)} a portion</li>
            <li className="rounded-full border border-line px-3 py-1">{recipe.minutes} minutes</li>
          </ul>
        </section>

        <section className="poster mt-4 p-5">
          <h2 className="font-display text-2xl text-sea">Gather your ingredients</h2>
          <p className="mt-1 text-mute">
            {ingredients.filter((x) => have[x.id]).length} of {ingredients.length} ticked
          </p>
          <ul className="mt-3 space-y-4">
            {ingredients.map((x) => (
              <li key={x.id}>
                <label className="flex cursor-pointer gap-3">
                  <input
                    type="checkbox"
                    checked={!!have[x.id]}
                    onChange={() => setHave((h) => ({ ...h, [x.id]: !h[x.id] }))}
                    className="mt-1 h-6 w-6 shrink-0 accent-[var(--pri)]"
                  />
                  <span>
                    <span className="block font-semibold">
                      {x.name}, {x.amount} ({pounds(x.costPence)})
                    </span>
                    <span className="block text-sm text-mute">Its job: {x.job}</span>
                    <span className="block text-sm text-mute">Swap: {x.swap}</span>
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </section>

        <section className="poster mt-4 p-5">
          <h2 className="font-display text-2xl text-sea">Kit you need</h2>
          <p className="mt-1">{equipment.join(", ")}</p>
        </section>

        <button
          type="button"
          disabled={!allHave}
          onClick={() => {
            setStage("cook");
            window.scrollTo(0, 0);
          }}
          className="mt-6 flex min-h-12 w-full items-center justify-center rounded-md bg-pri px-5 font-bold text-onpri shadow-[0_3px_0_var(--ink)] disabled:opacity-50"
        >
          Start cooking
        </button>
        {!allHave && <p className="mt-2 text-sm text-mute">Tick everything you have to start.</p>}
      </main>
    );
  }

  if (stage === "reflect") {
    const missed = reflect.filter((_, k) => !ticks[k]);

    if (result) {
      return (
        <main className="mx-auto max-w-2xl px-4 py-6">
          {back}
          <section className="poster mt-2 p-6">
            <h1 className="font-display text-4xl text-pri">
              {result === "saved" ? "Cook saved" : "Here’s what to change"}
            </h1>
            {missed.length === 0 ? (
              <p className="mt-3 text-lg">A clean cook. Nothing to fix.</p>
            ) : (
              <ul className="mt-3 space-y-3">
                {missed.map((m) => (
                  <li key={m.check} className="rounded-md border-2 border-line p-3">
                    <p className="font-semibold">{m.check}</p>
                    <p className="mt-1">
                      <span className="font-bold text-pri">Next time: </span>
                      {m.tip}
                    </p>
                  </li>
                ))}
              </ul>
            )}
            {hints === "guided" && (
              <p className="mt-4 text-mute">
                You used Guided mode. Try it again in Solo mode to work towards mastering this skill.
              </p>
            )}
            {result === "local" && (
              <p className="mt-4">
                This cook wasn’t saved.{" "}
                <Link href="/signup" className="font-bold text-pri underline">
                  Sign up
                </Link>{" "}
                to keep your journal and track your progress.
              </p>
            )}
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={restart}
                className="min-h-12 rounded-md bg-pri px-6 font-bold text-onpri shadow-[0_3px_0_var(--ink)]"
              >
                Cook it again
              </button>
              <Link
                href={signedIn ? "/dashboard" : "/"}
                className="flex min-h-12 items-center rounded-md border-2 border-line px-6 font-bold"
              >
                {signedIn ? "Back to dashboard" : "Back to home"}
              </Link>
            </div>
          </section>
        </main>
      );
    }

    return (
      <main className="mx-auto max-w-2xl px-4 py-6">
        {back}
        <section className="poster mt-2 p-6">
          <h1 className="font-display text-4xl">How did it turn out?</h1>
          <p className="mt-2 text-mute">
            Tick only what really happened. Honest answers are what help you improve.
          </p>

          <ul className="mt-4 space-y-3">
            {reflect.map((r, k) => (
              <li key={r.check}>
                <label className="flex min-h-11 cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    checked={!!ticks[k]}
                    onChange={() => setTicks((t) => ({ ...t, [k]: !t[k] }))}
                    className="mt-1 h-6 w-6 shrink-0 accent-[var(--pri)]"
                  />
                  <span>{r.check}</span>
                </label>
              </li>
            ))}
          </ul>

          <label htmlFor="notes" className="mt-5 block font-semibold">
            Notes for next time (optional)
          </label>
          <textarea
            id="notes"
            value={notes}
            maxLength={500}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
            className="mt-1 w-full rounded-md border-2 border-line bg-bg p-3 text-ink"
            placeholder="e.g. My hob runs hot, so level 5 was plenty."
          />
          <p className="text-right text-xs text-mute">{notes.length} / 500</p>

          {error && (
            <p role="alert" className="mt-3 rounded-md border-2 border-pri bg-pri/10 p-3 font-semibold">
              {error}
            </p>
          )}

          <div className="mt-5 flex flex-wrap gap-3">
            {signedIn ? (
              <button
                type="button"
                disabled={pending}
                onClick={submit}
                className="min-h-12 rounded-md bg-pri px-6 font-bold text-onpri shadow-[0_3px_0_var(--ink)] disabled:opacity-60"
              >
                {pending ? "Saving…" : "Save to my journal"}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setResult("local")}
                className="min-h-12 rounded-md bg-pri px-6 font-bold text-onpri shadow-[0_3px_0_var(--ink)]"
              >
                See what to change
              </button>
            )}
            <button
              type="button"
              onClick={() => setStage("cook")}
              className="min-h-12 rounded-md border-2 border-line px-6 font-bold"
            >
              Back to the steps
            </button>
          </div>
          {!signedIn && (
            <p className="mt-3 text-sm text-mute">
              You’re cooking as a guest, so this won’t be saved.{" "}
              <Link href="/signup" className="font-bold text-pri underline">
                Sign up
              </Link>{" "}
              to keep your journal.
            </p>
          )}
        </section>
      </main>
    );
  }

  const step = steps[i];
  if (!step) return null;
  const p = step.predict;
  const picked: number | undefined = answers[step.id];
  const answered = picked !== undefined;
  const needsAnswer = !!p && !answered;
  const showCues = hints === "guided" || peek;
  const last = i === steps.length - 1;

  return (
    <main className="mx-auto max-w-2xl px-4 py-6">
      {back}
      <p className="mt-2 text-sm font-semibold text-mute">
        Step {i + 1} of {steps.length}
      </p>
      <div className="mt-1 h-2 rounded bg-line">
        <div className="h-2 rounded bg-pri" style={{ width: `${((i + 1) / steps.length) * 100}%` }} />
      </div>

      <div className="mt-3 flex gap-2" role="group" aria-label="Hint level">
        {(["guided", "solo"] as const).map((h) => (
          <button
            key={h}
            type="button"
            aria-pressed={hints === h}
            onClick={() => setHints(h)}
            className={`min-h-11 flex-1 rounded-md border-2 px-3 font-semibold ${hints === h ? "border-pri text-pri" : "border-line text-mute"
              }`}
          >
            {h === "guided" ? "Guided" : "Solo"}
          </button>
        ))}
      </div>
      <p className="mt-1 text-sm text-mute">Solo hides the cues until you ask for them.</p>

      <h1 className="mt-4 font-display text-4xl">{step.title}</h1>

      {p && (
        <section className="poster mt-4 p-5">
          <p className="text-sm font-bold uppercase tracking-widest text-mute">Before you start</p>
          <h2 className="mt-1 font-display text-2xl">{p.question}</h2>
          <div className="mt-3 space-y-2">
            {p.options.map((o, k) => {
              const right = answered && k === p.correct;
              const wrongPick = answered && k === picked && k !== p.correct;
              return (
                <button
                  key={k}
                  type="button"
                  disabled={answered}
                  onClick={() => setAnswers((a) => ({ ...a, [step.id]: k }))}
                  className={`min-h-12 w-full rounded-md border-2 p-3 text-left ${right ? "border-ok bg-okbg text-okink" : wrongPick ? "border-pri" : "border-line"
                    }`}
                >
                  {o.text}
                </button>
              );
            })}
          </div>
          {picked !== undefined && (
            <p role="status" className="mt-3 rounded-md bg-bg p-3">
              {picked === p.correct ? "Correct. " : "Not quite. "}
              {p.options[picked]?.feedback}
              {picked !== p.correct && (
                <>
                  {" "}
                  <b>The better answer:</b> {p.options[p.correct]?.feedback}
                </>
              )}
            </p>
          )}
        </section>
      )}

      {(!p || answered) && (
        <section className="poster mt-4 p-5">
          <h2 className="font-display text-2xl text-sea">What to do</h2>
          <p className="mt-2">{step.action}</p>
          {step.timeHintSec && <Timer key={step.id} seconds={step.timeHintSec} />}

          {showCues ? (
            <div className="mt-4 space-y-2">
              <p>
                <span className="font-bold text-pri">What to look for: </span>
                {step.cue}
              </p>
              <p>
                <span className="font-bold text-pri">Why: </span>
                {step.why}
              </p>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setPeek(true)}
              className="mt-4 min-h-11 font-bold text-pri underline"
            >
              Stuck? Peek at the cues
            </button>
          )}

          <details className="mt-4 rounded-md border-2 border-line p-3">
            <summary className="cursor-pointer font-semibold">Something went wrong?</summary>
            <p className="mt-2">
              <span className="font-bold">What happens: </span>
              {step.commonMistake.whatHappens}
            </p>
            <p className="mt-1">
              <span className="font-bold">Fix: </span>
              {step.commonMistake.fix}
            </p>
          </details>
        </section>
      )}

      <div className="mt-6 flex gap-3">
        <button
          type="button"
          onClick={() => (i === 0 ? setStage("prep") : go(i - 1))}
          className="min-h-12 flex-1 rounded-md border-2 border-line px-5 font-bold"
        >
          Back
        </button>
        <button
          type="button"
          disabled={needsAnswer}
          onClick={() => {
            if (last) {
              setStage("reflect");
              window.scrollTo(0, 0);
            } else go(i + 1);
          }}
          className="min-h-12 flex-1 rounded-md bg-pri px-5 font-bold text-onpri shadow-[0_3px_0_var(--ink)] disabled:opacity-50"
        >
          {last ? "Finish cooking" : "Next step"}
        </button>
      </div>
    </main>
  );
}