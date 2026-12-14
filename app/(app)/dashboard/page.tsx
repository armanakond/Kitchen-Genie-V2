import { Suspense } from "react";
import Link from "next/link";
import DashPanels from "@/components/DashPanels";
import { getAttempts } from "@/lib/progress";
import { MASTERY_COOKS, skillProgress } from "@/lib/mastery";

const SKILLS = ["Dry-pan searing", "Boiling and simmering", "Knife basics"];

async function DashboardBody() {
  const attempts = await getAttempts();
  const latest = attempts[0];
  const tip = latest?.checks.find((c) => !c.passed)?.tip;

  const rows = SKILLS.map((name) => {
    const mine = attempts.filter((a) => a.recipes?.skill === name);
    return { name, ...skillProgress(mine) };
  });
  const started = rows.filter((r) => r.cooks > 0).length;

  const log = latest ? (
    <div>
      <p className="font-semibold">{latest.recipes?.name ?? latest.recipe_id}</p>
      <p className="text-sm text-mute">
        {new Date(latest.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}{" "}
        · {latest.hints === "solo" ? "Solo" : "Guided"}
      </p>
      <p className="mt-2">{tip ? `Next time: ${tip}` : "Clean cook. Nothing to fix."}</p>
      {latest.notes && <p className="mt-2 break-words italic">“{latest.notes}”</p>}
    </div>
  ) : (
    <p className="text-mute">No cooks yet. Your notes will show up here.</p>
  );

  const chart = (
    <ul className="grid gap-3 md:grid-cols-3 md:gap-4">
      {rows.map((s) => (
        <li key={s.name} className="border-2 border-line bg-card p-3">
          <div className="flex items-center justify-between gap-3">
            <p className="min-w-0 font-semibold">{s.name}</p>
            <span
              className={`shrink-0 px-2 py-0.5 text-xs font-bold ${s.mastered ? "bg-okbg text-okink" : "bg-line/60 text-mute"
                }`}
            >
              {s.mastered
                ? "Mastered"
                : s.cooks === 0
                  ? "Not started"
                  : `${Math.min(s.cooks, MASTERY_COOKS)} of ${MASTERY_COOKS}`}
            </span>
          </div>
          <div className="mt-2 flex gap-1.5" aria-hidden="true">
            {Array.from({ length: MASTERY_COOKS }).map((_, i) => (
              <span
                key={i}
                className={`h-2 flex-1 ${s.mastered ? "bg-ok" : i < s.cooks ? "bg-pri" : "bg-line"}`}
              />
            ))}
          </div>
          {s.cooks >= MASTERY_COOKS && !s.mastered && (
            <p className="mt-2 text-sm text-mute">Next cook: use Solo mode.</p>
          )}
        </li>
      ))}
    </ul>
  );

  return (
    <>
      {/* Phone: one screen, boxes open and scroll inside */}
      <main className="flex h-full flex-col gap-3 px-4 py-3 md:hidden">
        <h1 className="font-display text-2xl">Ready to cook?</h1>

        <section className="poster shrink-0 p-4">
          <p className="font-pirate text-2xl text-pri">WANTED</p>
          <h2 className="font-display text-xl leading-tight">Crispy black bean quesadilla</h2>
          <p className="mt-1 text-sm text-mute">£1.15 · 12 min · 1 pan</p>
          <Link
            href="/cook/black-bean-quesadilla"
            className="mt-3 flex min-h-12 items-center justify-center bg-pri font-bold text-onpri shadow-[0_3px_0_var(--ink)]"
          >
            Start cooking
          </Link>
        </section>

        <DashPanels
          defaultOpen="chart"
          panels={[
            {
              id: "chart",
              title: "Skills",
              hint: `${started} of ${SKILLS.length} started`,
              content: chart,
            },
            {
              id: "log",
              title: "Captain’s log",
              hint: latest ? (latest.recipes?.name ?? "Last cook") : "No cooks yet",
              content: log,
            },
          ]}
        />
      </main>

      {/* Desktop */}
      <main className="mx-auto hidden max-w-5xl px-4 py-6 md:block">
        <h1 className="font-display text-5xl leading-tight">What’s on the galley menu today?</h1>

        <div className="mt-6 grid gap-6 lg:grid-cols-5">
          <section className="poster p-6 text-center lg:col-span-3">
            <p className="font-pirate text-5xl text-pri">WANTED</p>
            <p className="text-sm font-bold uppercase tracking-widest text-mute">
              for tonight’s dinner
            </p>
            <div className="mx-auto mt-4 flex aspect-[4/3] w-full max-w-sm items-center justify-center border-2 border-line bg-bg text-mute">
              Dish photo
            </div>
            <h2 className="mt-4 font-display text-3xl">Crispy black bean quesadilla</h2>
            <p className="mt-1 text-mute">Skill: dry-pan searing</p>
            <p className="mt-3 text-sm font-semibold">£1.15 a portion · 12 minutes · 1 pan</p>
            <Link
              href="/cook/black-bean-quesadilla"
              className="mt-5 flex min-h-12 items-center justify-center bg-pri px-5 font-bold text-onpri shadow-[0_3px_0_var(--ink)]"
            >
              Start cooking
            </Link>
          </section>

          <div className="space-y-6 lg:col-span-2">
            <section className="poster p-5">
              <h2 className="font-display text-2xl text-sea">Captain’s log</h2>
              <div className="mt-2">{log}</div>
            </section>
            <section className="poster p-5">
              <h2 className="font-display text-2xl text-sea">Provisions running low</h2>
              <p className="mt-2 text-mute">The pantry is coming soon.</p>
            </section>
          </div>
        </div>

        <section className="mt-10">
          <h2 className="font-display text-3xl text-sea">Skills</h2>
          <p className="mt-1 text-mute">
            Cook a skill {MASTERY_COOKS} times to master it. Make the last one in Solo mode.
          </p>
          <div className="mt-4">{chart}</div>
        </section>
      </main>
    </>
  );
}

export default function Page() {
  return (
    <Suspense
      fallback={<main className="mx-auto max-w-5xl px-4 py-6 text-mute">Loading…</main>}
    >
      <DashboardBody />
    </Suspense>
  );
}