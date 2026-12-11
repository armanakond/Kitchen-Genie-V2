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
    tip: "Re-read the steps and compare them with what you saw.",
  },
];

const primary =
  "min-h-12 bg-pri px-6 font-bold text-onpri shadow-[0_3px_0_var(--ink)] disabled:opacity-50";
const secondary = "min-h-12 border-2 border-line px-6 font-bold";
const label = "text-xs font-bold uppercase tracking-widest";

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

  useEffect(() => {
    if (left === 0) navigator.vibrate?.([300, 150, 300]);
  }, [left]);

  return (
    <div className="border-2 border-line p-4">
      <p className={`${label} text-mute`}>Timer</p>
      <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
        <span className="font-display text-5xl tabular-nums">
          {left === 0 ? "Time’s up" : fmt(left)}
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              if (left === 0) setLeft(seconds);
              setRunning((r) => !r);
            }}
            className="min-h-11 bg-pri px-5 font-bold text-onpri"
          >
            {running ? "Pause" : left === 0 ? "Again" : "Start"}
          </button>
          <button
            type="button"
            onClick={() => {
              setRunning(false);
              setLeft(seconds);
            }}
            className="min-h-11 border-2 border-line px-4 font-semibold"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default function CookFlow({ recipe }: { recipe: Recipe }) {
  const { steps, ingredients, equipment } = recipe.data;
  const reflect = recipe.data.reflect ?? DEFAULT_REFLECT;
  const kit = equipment.map((e) => (typeof e === "string" ? { name: e, buyUrl: undefined } : e));
  const hasLinks = ingredients.some((x) => x.buyUrl) || kit.some((k) => k.buyUrl);

  const [stage, setStage] = useState<Stage>("prep");
  const [have, setHave] = useState<Record<string, boolean>>({});
  const [i, setI] = useState(0);
  const [hints, setHints] = useState<Hints>("guided");
  const [peek, setPeek] = useState(false);
  const [ticks, setTicks] = useState<Record<number, boolean>>({});
  const [notes, setNotes] = useState("");
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const total = ingredients.reduce((n, x) => n + x.costPence, 0);
  const allHave = ingredients.every((x) => have[x.id]);

  // Keep the screen awake while cooking.
  useEffect(() => {
    if (stage !== "cook") return;
    let lock: WakeLockSentinel | null = null;
    const request = async () => {
      try {
        lock = (await navigator.wakeLock?.request("screen")) ?? null;
      } catch {
        // Not supported or not allowed. Cooking still works.
      }
    };
    request();
    const onVisible = () => {
      if (document.visibilityState === "visible") request();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      document.removeEventListener("visibilitychange", onVisible);
      lock?.release().catch(() => { });
    };
  }, [stage]);

  function go(next: number) {
    setI(next);
    setPeek(false);
    window.scrollTo(0, 0);
  }

  function restart() {
    setI(0);
    setPeek(false);
    setTicks({});
    setNotes("");
    setSaved(false);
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
      if (res.ok) setSaved(true);
      else setError(res.error);
    });
  };

  const back = (
    <Link href="/dashboard" className="inline-flex min-h-11 items-center font-semibold text-pri">
      ← Dashboard
    </Link>
  );

  if (stage === "prep") {
    return (
      <main className="mx-auto max-w-2xl px-4 py-6">
        {back}
        <section className="poster mt-2 p-5">
          <p className="font-pirate text-3xl text-pri">WANTED</p>
          <h1 className="mt-1 font-display text-3xl">{recipe.name}</h1>
          <p className="mt-2 text-lg">
            {pounds(total)} a portion · {recipe.minutes} minutes
          </p>
        </section>

        <section className="poster mt-4 p-5">
          <h2 className="font-display text-2xl text-sea">Ingredients</h2>
          <p className="mt-1 text-mute">
            {ingredients.filter((x) => have[x.id]).length} of {ingredients.length} ticked
          </p>
          <ul className="mt-3 space-y-4">
            {ingredients.map((x) => (
              <li key={x.id} className="flex items-start gap-3">
                <input
                  id={`ing-${x.id}`}
                  type="checkbox"
                  checked={!!have[x.id]}
                  onChange={() => setHave((h) => ({ ...h, [x.id]: !h[x.id] }))}
                  className="mt-1 h-6 w-6 shrink-0 accent-[var(--pri)]"
                />
                <div className="flex-1">
                  <label htmlFor={`ing-${x.id}`} className="block cursor-pointer text-lg font-semibold">
                    {x.name}, {x.amount} ({pounds(x.costPence)})
                  </label>
                  <p className="text-mute">Or use: {x.swap}</p>
                </div>
                {x.buyUrl && (
                  <a
                    href={x.buyUrl}
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className="inline-flex min-h-11 shrink-0 items-center border-2 border-line px-3 font-semibold text-pri"
                  >
                    Buy ↗
                  </a>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section className="poster mt-4 p-5">
          <h2 className="font-display text-2xl text-sea">Kit</h2>
          <ul className="mt-2 space-y-2">
            {kit.map((k) => (
              <li key={k.name} className="flex items-center justify-between gap-3 text-lg">
                <span>{k.name}</span>
                {k.buyUrl && (
                  <a
                    href={k.buyUrl}
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className="inline-flex min-h-11 items-center border-2 border-line px-3 text-base font-semibold text-pri"
                  >
                    Buy ↗
                  </a>
                )}
              </li>
            ))}
          </ul>
        </section>

        {hasLinks && (
          <p className="mt-3 text-sm text-mute">
            Some links are affiliate links. If you buy through them we may earn a small commission, at
            no extra cost to you.
          </p>
        )}

        <button
          type="button"
          disabled={!allHave}
          onClick={() => {
            setStage("cook");
            window.scrollTo(0, 0);
          }}
          className={`${primary} mt-6 flex w-full items-center justify-center`}
        >
          Start cooking
        </button>
        {!allHave && <p className="mt-2 text-sm text-mute">Tick everything you have to start.</p>}
      </main>
    );
  }

  if (stage === "reflect") {
    const missed = reflect.filter((_, k) => !ticks[k]);

    if (saved) {
      return (
        <main className="mx-auto max-w-2xl px-4 py-6">
          {back}
          <section className="poster mt-2 p-6">
            <h1 className="font-display text-4xl text-pri">Cook saved</h1>
            {missed.length === 0 ? (
              <p className="mt-3 text-lg">A clean cook. Nothing to fix.</p>
            ) : (
              <ul className="mt-3 space-y-3">
                {missed.map((m) => (
                  <li key={m.check} className="border-2 border-line p-3">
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
              <p className="mt-4 text-mute">Try it again with Solo mode to work towards mastering it.</p>
            )}
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" onClick={restart} className={primary}>
                Cook it again
              </button>
              <Link href="/dashboard" className={`${secondary} flex items-center`}>
                Back to dashboard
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
          <p className="mt-2 text-mute">Tick only what really happened.</p>

          <ul className="mt-4 space-y-3">
            {reflect.map((r, k) => (
              <li key={r.check}>
                <label className="flex min-h-11 cursor-pointer items-start gap-3 text-lg">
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
            className="mt-1 w-full border-2 border-line bg-bg p-3 text-ink"
            placeholder="e.g. My hob runs hot, so level 5 was plenty."
          />

          {error && (
            <p role="alert" className="mt-3 border-2 border-pri bg-pri/10 p-3 font-semibold">
              {error}
            </p>
          )}

          <div className="mt-5 flex flex-wrap gap-3">
            <button type="button" disabled={pending} onClick={submit} className={primary}>
              {pending ? "Saving…" : "Save to my journal"}
            </button>
            <button type="button" onClick={() => setStage("cook")} className={secondary}>
              Back to the steps
            </button>
          </div>
        </section>
      </main>
    );
  }

  const step = steps[i];
  if (!step) return null;
  const tips = hints === "guided" || peek;
  const last = i === steps.length - 1;

  return (
    <main className="mx-auto max-w-2xl px-4 py-6">
      {back}

      <div className="mt-2 flex items-center justify-between text-sm font-semibold text-mute">
        <span>
          Step {i + 1} of {steps.length}
        </span>
        {step.heat && step.heat !== "none" && (
          <span className="border border-line px-2 py-1">Heat: {step.heat}</span>
        )}
      </div>
      <div className="mt-1 h-2 bg-line">
        <div className="h-2 bg-pri" style={{ width: `${((i + 1) / steps.length) * 100}%` }} />
      </div>

      <div className="mt-3 flex gap-2" role="group" aria-label="Tips">
        {(["guided", "solo"] as const).map((h) => (
          <button
            key={h}
            type="button"
            aria-pressed={hints === h}
            onClick={() => setHints(h)}
            className={`min-h-11 flex-1 border-2 px-3 font-semibold ${hints === h ? "border-pri text-pri" : "border-line text-mute"
              }`}
          >
            {h === "guided" ? "Guided (tips on)" : "Solo (tips off)"}
          </button>
        ))}
      </div>

      <h1 className="mt-4 font-display text-4xl">{step.title}</h1>

      <section className="poster mt-4 p-5">
        <ol className="space-y-3">
          {step.do.map((d, k) => (
            <li key={d} className="flex gap-3 text-lg">
              <span className="grid h-7 w-7 shrink-0 place-items-center bg-pri text-base font-bold text-onpri">
                {k + 1}
              </span>
              <span>{d}</span>
            </li>
          ))}
        </ol>
        {step.timerSeconds && (
          <div className="mt-4">
            <Timer key={step.id} seconds={step.timerSeconds} />
          </div>
        )}
      </section>

      {step.expect && (
        <section className="mt-3 border-2 border-ok bg-okbg p-4 text-okink">
          <p className={label}>You should see</p>
          <p className="mt-1 text-lg font-semibold">{step.expect}</p>
        </section>
      )}

      {tips ? (
        <>
          {step.lookFor && step.lookFor.length > 0 && (
            <section className="mt-3 border-2 border-line p-4">
              <p className={`${label} text-mute`}>Look for</p>
              <ul className="mt-2 space-y-3">
                {step.lookFor.map((l) => (
                  <li key={l.text}>
                    <p className="text-lg font-semibold">{l.text}</p>
                    {l.image && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={l.image} alt={l.text} className="mt-2 h-32 w-full object-cover" />
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {step.lookOut && step.lookOut.length > 0 && (
            <section className="mt-3 border-2 border-pri p-4">
              <p className={`${label} text-pri`}>Look out for</p>
              <ul className="mt-2 space-y-1 text-lg font-semibold">
                {step.lookOut.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </section>
          )}

          {step.problems?.map((p) => (
            <section key={p.question} className="mt-3 border-2 border-line bg-card p-4">
              <p className={`${label} text-pri`}>Not working?</p>
              <h2 className="mt-1 font-display text-xl">{p.question}</h2>
              <ol className="mt-3">
                {p.options.map((o, k) => (
                  <li key={o.what} className="border-t border-line py-2 first:border-t-0">
                    <p className="font-semibold">
                      {k + 1}. {o.what}
                    </p>
                    <p className="text-ink/80">→ {o.fix}</p>
                  </li>
                ))}
              </ol>
            </section>
          ))}

          {step.why && (
            <details className="mt-3 border border-line p-3">
              <summary className="cursor-pointer font-semibold">Why do this?</summary>
              <p className="mt-2">{step.why}</p>
            </details>
          )}
        </>
      ) : (
        <button
          type="button"
          onClick={() => setPeek(true)}
          className="mt-3 min-h-11 font-bold text-pri underline"
        >
          Stuck? Show tips
        </button>
      )}

      <div className="mt-6 flex gap-3">
        <button
          type="button"
          onClick={() => (i === 0 ? setStage("prep") : go(i - 1))}
          className={`${secondary} flex-1`}
        >
          Back
        </button>
        <button
          type="button"
          onClick={() => {
            if (last) {
              setStage("reflect");
              window.scrollTo(0, 0);
            } else go(i + 1);
          }}
          className={`${primary} flex-[2]`}
        >
          {last ? "Done, finish cooking" : "Done, next step"}
        </button>
      </div>
    </main>
  );
}