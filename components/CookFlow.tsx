"use client";

import {
  useEffect,
  useState,
  useTransition,
  type CSSProperties,
  type ReactNode,
} from "react";
import Link from "next/link";
import type { Recipe } from "@/lib/recipe-schema";
import { saveAttempt } from "@/app/actions/attempts";
import { MASTERY_COOKS } from "@/lib/mastery";

type Stage = "prep" | "cook" | "reflect";
type Hints = "guided" | "solo";

const DEFAULT_REFLECT = [
  {
    check: "It turned out like the recipe says",
    tip: "Re-read the steps and compare them with what you saw.",
  },
];

const CONFETTI = ["var(--pri)", "var(--gold)", "var(--sea)", "var(--ok)"];

const primary =
  "flex min-h-12 items-center justify-center bg-pri px-6 font-bold text-onpri shadow-[0_3px_0_var(--ink)] disabled:opacity-50";
const secondary = "flex min-h-12 items-center justify-center border-2 border-line px-5 font-bold";
const label = "text-xs font-bold uppercase tracking-widest";

function pounds(pence: number) {
  return `£${(pence / 100).toFixed(2)}`;
}

function fmt(s: number) {
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function Screen({
  top,
  bottom,
  scrollKey,
  children,
}: {
  top: ReactNode;
  bottom: ReactNode;
  scrollKey: string;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto flex h-full w-full max-w-2xl flex-col md:block md:h-auto md:px-4 md:py-6">
      <div className="shrink-0 px-4 pt-2 md:px-0 md:pt-0">{top}</div>
      <div
        key={scrollKey}
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-3 md:overflow-visible md:px-0"
      >
        {children}
      </div>
      <div className="shrink-0 border-t-2 border-line bg-card px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 md:border-0 md:bg-transparent md:px-0 md:pb-0">
        {bottom}
      </div>
    </div>
  );
}

function Box({
  id,
  title,
  tone = "line",
  open,
  onToggle,
  children,
}: {
  id: string;
  title: string;
  tone?: "line" | "pri";
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <section className={`border-2 bg-card ${tone === "pri" ? "border-pri" : "border-line"}`}>
      <h2>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`box-${id}`}
          onClick={onToggle}
          className="flex min-h-12 w-full items-center justify-between gap-3 px-4 text-left font-bold"
        >
          <span className={tone === "pri" ? "text-pri" : ""}>{title}</span>
          <span aria-hidden="true" className="text-xl leading-none">
            {open ? "−" : "+"}
          </span>
        </button>
      </h2>
      <div
        id={`box-${id}`}
        hidden={!open}
        className="max-h-[35dvh] overflow-y-auto overscroll-contain border-t border-line px-4 py-3"
      >
        {children}
      </div>
    </section>
  );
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
    <div className="flex items-center justify-between gap-3 border-2 border-line p-3">
      <span className="font-display text-4xl tabular-nums">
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
          className="min-h-11 border-2 border-line px-3 font-semibold"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

function Confetti() {
  return (
    <div aria-hidden="true" className="confetti">
      {Array.from({ length: 28 }).map((_, k) => (
        <i
          key={k}
          style={
            {
              left: `${(k * 37) % 100}%`,
              background: CONFETTI[k % CONFETTI.length],
              "--d": `${(k % 7) * 0.12}s`,
              "--t": `${1.6 + (k % 5) * 0.25}s`,
              "--x": `${((k % 5) - 2) * 36}px`,
            } as CSSProperties
          }
        />
      ))}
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
  const [peeked, setPeeked] = useState(false);
  const [showTips, setShowTips] = useState(false);
  const [openBox, setOpenBox] = useState<string | null>(null);
  const [ticks, setTicks] = useState<Record<number, boolean>>({});
  const [notes, setNotes] = useState("");
  const [result, setResult] = useState<{ cooks: number; mastered: boolean } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const total = ingredients.reduce((n, x) => n + x.costPence, 0);
  const allHave = ingredients.every((x) => have[x.id]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [stage, i, result]);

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

  function toggleBox(id: string) {
    setOpenBox((o) => (o === id ? null : id));
  }

  function go(next: number) {
    setI(next);
    setShowTips(false);
    setOpenBox(null);
  }

  function done() {
    navigator.vibrate?.(15);
    if (i === steps.length - 1) setStage("reflect");
    else go(i + 1);
  }

  function restart() {
    setI(0);
    setShowTips(false);
    setOpenBox(null);
    setPeeked(false);
    setTicks({});
    setNotes("");
    setResult(null);
    setError(null);
    setStage("cook");
  }

  const submit = () => {
    setError(null);
    startTransition(async () => {
      const res = await saveAttempt({
        recipeId: recipe.id,
        skill: recipe.skill,
        hints: peeked ? "guided" : hints,
        checks: reflect.map((r, k) => ({ check: r.check, passed: !!ticks[k], tip: r.tip })),
        notes: notes.trim() || undefined,
      });
      if (res.ok) setResult({ cooks: res.cooks, mastered: res.mastered });
      else setError(res.error);
    });
  };

  const exit = (
    <Link href="/recipes" className="inline-flex min-h-11 items-center font-semibold text-pri">
      ← Recipes
    </Link>
  );

  /* ---------- Prep ---------- */
  if (stage === "prep") {
    return (
      <Screen
        scrollKey="prep"
        top={exit}
        bottom={
          <>
            <button
              type="button"
              disabled={!allHave}
              onClick={() => setStage("cook")}
              className={`${primary} w-full`}
            >
              Start cooking
            </button>
            {!allHave && (
              <p className="mt-2 text-center text-sm text-mute">Tick everything you have.</p>
            )}
          </>
        }
      >
        <h1 className="font-display text-2xl md:text-3xl">{recipe.name}</h1>
        <p className="mt-1 text-mute">
          {pounds(total)} a portion · {recipe.minutes} min
        </p>

        <p className={`${label} mt-4 text-mute`}>
          Ingredients ({ingredients.filter((x) => have[x.id]).length}/{ingredients.length})
        </p>
        <ul className="mt-2 space-y-2">
          {ingredients.map((x) => (
            <li key={x.id} className="border-2 border-line bg-card">
              <div className="flex items-center gap-3 p-3">
                <input
                  id={`ing-${x.id}`}
                  type="checkbox"
                  checked={!!have[x.id]}
                  onChange={() => setHave((h) => ({ ...h, [x.id]: !h[x.id] }))}
                  className="h-6 w-6 shrink-0 accent-[var(--pri)]"
                />
                <label
                  htmlFor={`ing-${x.id}`}
                  className="min-w-0 flex-1 cursor-pointer text-lg font-semibold leading-snug"
                >
                  {x.name} <span className="font-normal text-mute">· {x.amount}</span>
                </label>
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
              </div>
              <details className="border-t border-line px-3 text-sm">
                <summary className="flex min-h-11 cursor-pointer items-center font-semibold text-pri">
                  Don’t have it?
                </summary>
                <p className="pb-3">Use: {x.swap}</p>
              </details>
            </li>
          ))}
        </ul>

        <div className="mt-3">
          <Box
            id="kit"
            title={`Kit (${kit.length})`}
            open={openBox === "kit"}
            onToggle={() => toggleBox("kit")}
          >
            <ul className="space-y-2">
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
          </Box>
        </div>

        {hasLinks && (
          <p className="mt-3 text-xs text-mute">
            Some links are affiliate links. We may earn a small commission, at no cost to you.
          </p>
        )}
      </Screen>
    );
  }

  /* ---------- Reflect and saved ---------- */
  if (stage === "reflect") {
    const missed = reflect.filter((_, k) => !ticks[k]);

    if (result) {
      return (
        <Screen
          scrollKey="saved"
          top={<div className="min-h-11" />}
          bottom={
            <div className="flex gap-3">
              <button type="button" onClick={restart} className={`${primary} flex-1`}>
                Cook again
              </button>
              <Link href="/recipes" className={`${secondary} flex-1`}>
                Recipes
              </Link>
            </div>
          }
        >
          <Confetti />
          <div className="poster p-5 text-center">
            <p className="font-pirate text-4xl text-pri">
              {result.mastered ? "Skill mastered!" : "Nice cook!"}
            </p>
            <p className="mt-2 font-semibold">{recipe.skill}</p>
            <div className="mt-3 flex gap-1.5" aria-hidden="true">
              {Array.from({ length: MASTERY_COOKS }).map((_, k) => (
                <span
                  key={k}
                  className={`h-3 flex-1 ${result.mastered ? "bg-ok" : k < result.cooks ? "bg-pri" : "bg-line"
                    }`}
                />
              ))}
            </div>
            <p className="mt-2 text-mute">
              {result.mastered
                ? "You can do this on your own now."
                : `${Math.min(result.cooks, MASTERY_COOKS)} of ${MASTERY_COOKS} cooks${hints === "guided" || peeked ? ". Try the next one with tips off." : ""
                }`}
            </p>
          </div>

          {missed.length > 0 && (
            <div className="mt-3 space-y-2">
              <p className={`${label} text-mute`}>Next time</p>
              {missed.map((m) => (
                <p key={m.check} className="border-2 border-line bg-card p-3">
                  {m.tip}
                </p>
              ))}
            </div>
          )}
        </Screen>
      );
    }

    return (
      <Screen
        scrollKey="reflect"
        top={exit}
        bottom={
          <div className="flex gap-3">
            <button type="button" onClick={() => setStage("cook")} className={`${secondary} flex-1`}>
              Back
            </button>
            <button
              type="button"
              disabled={pending}
              onClick={submit}
              className={`${primary} flex-[2]`}
            >
              {pending ? "Saving…" : "Save my cook"}
            </button>
          </div>
        }
      >
        <h1 className="font-display text-2xl md:text-3xl">How did it go?</h1>
        <p className="mt-1 text-mute">Tick what really happened.</p>

        <ul className="mt-3 space-y-2">
          {reflect.map((r, k) => (
            <li key={r.check}>
              <label className="flex min-h-12 cursor-pointer items-center gap-3 border-2 border-line bg-card p-3 text-lg">
                <input
                  type="checkbox"
                  checked={!!ticks[k]}
                  onChange={() => setTicks((t) => ({ ...t, [k]: !t[k] }))}
                  className="h-6 w-6 shrink-0 accent-[var(--pri)]"
                />
                <span>{r.check}</span>
              </label>
            </li>
          ))}
        </ul>

        <label htmlFor="notes" className="mt-4 block font-semibold">
          Notes (optional)
        </label>
        <textarea
          id="notes"
          value={notes}
          maxLength={500}
          onChange={(e) => setNotes(e.target.value)}
          rows={2}
          className="mt-1 w-full border-2 border-line bg-bg p-3 text-ink"
          placeholder="e.g. My hob runs hot."
        />

        {error && (
          <p role="alert" className="mt-3 border-2 border-pri bg-pri/10 p-3 font-semibold">
            {error}
          </p>
        )}
      </Screen>
    );
  }

  /* ---------- Cook ---------- */
  const step = steps[i];
  if (!step) return null;
  const tips = hints === "guided" || showTips;
  const last = i === steps.length - 1;

  return (
    <Screen
      scrollKey={`step-${i}`}
      top={
        <>
          <div className="flex items-center justify-between gap-2">
            {exit}
            <button
              type="button"
              aria-pressed={hints === "guided"}
              onClick={() => setHints((h) => (h === "guided" ? "solo" : "guided"))}
              className="min-h-11 border-2 border-line px-3 text-sm font-semibold"
            >
              Tips: {hints === "guided" ? "on" : "off"}
            </button>
          </div>
          <div className="mt-1 flex items-center justify-between text-sm font-semibold text-mute">
            <span>
              Step {i + 1} of {steps.length}
            </span>
            {step.heat && step.heat !== "none" && (
              <span className="border border-line px-2 py-0.5">Heat: {step.heat}</span>
            )}
          </div>
          <div
            className="mt-1 h-2 bg-line"
            role="progressbar"
            aria-label="Progress"
            aria-valuemin={1}
            aria-valuemax={steps.length}
            aria-valuenow={i + 1}
          >
            <div
              className="h-2 bg-pri transition-[width] duration-500"
              style={{ width: `${((i + 1) / steps.length) * 100}%` }}
            />
          </div>
        </>
      }
      bottom={
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => (i === 0 ? setStage("prep") : go(i - 1))}
            className={`${secondary} flex-1`}
          >
            Back
          </button>
          <button type="button" onClick={done} className={`${primary} flex-[2]`}>
            {last ? "Finish" : "Next step"}
          </button>
        </div>
      }
    >
      <h1 className="font-display text-3xl">{step.title}</h1>

      <section className="poster mt-3 p-4">
        <ol className="space-y-2">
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
          <div className="mt-3">
            <Timer key={step.id} seconds={step.timerSeconds} />
          </div>
        )}
      </section>

      {step.expect && (
        <section className="mt-3 border-2 border-ok bg-okbg p-3 text-okink">
          <p className={label}>You should see</p>
          <p className="mt-1 text-lg font-semibold">{step.expect}</p>
        </section>
      )}

      {tips ? (
        <div className="mt-3 space-y-2">
          {step.lookFor && step.lookFor.length > 0 && (
            <Box
              id="look"
              title="Look for"
              open={openBox === "look"}
              onToggle={() => toggleBox("look")}
            >
              <ul className="space-y-3">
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
            </Box>
          )}

          {step.lookOut && step.lookOut.length > 0 && (
            <Box
              id="out"
              title="Look out for"
              tone="pri"
              open={openBox === "out"}
              onToggle={() => toggleBox("out")}
            >
              <ul className="space-y-1 text-lg font-semibold">
                {step.lookOut.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </Box>
          )}

          {step.problems && step.problems.length > 0 && (
            <Box
              id="fix"
              title="Not working?"
              tone="pri"
              open={openBox === "fix"}
              onToggle={() => toggleBox("fix")}
            >
              {step.problems.map((p) => (
                <div key={p.question}>
                  <p className="font-display text-lg">{p.question}</p>
                  <ol className="mt-2">
                    {p.options.map((o, k) => (
                      <li key={o.what} className="border-t border-line py-2 first:border-t-0">
                        <p className="font-semibold">
                          {k + 1}. {o.what}
                        </p>
                        <p>→ {o.fix}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </Box>
          )}

          {step.why && (
            <Box id="why" title="Why?" open={openBox === "why"} onToggle={() => toggleBox("why")}>
              <p>{step.why}</p>
            </Box>
          )}
        </div>
      ) : (
        <button
          type="button"
          onClick={() => {
            setShowTips(true);
            setPeeked(true);
          }}
          className="mt-3 min-h-11 font-bold text-pri underline"
        >
          Stuck? Show tips
        </button>
      )}
    </Screen>
  );
}