import { Suspense } from "react";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import UserBadge from "@/components/UserBadge";
import BottomNav from "@/components/BottomNav";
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

  return (
    <main className="mx-auto max-w-5xl px-4 pb-28 pt-5 md:py-6">
      <h1 className="font-display text-3xl leading-tight md:text-5xl">
        What’s on the galley menu today?
      </h1>

      <div className="mt-5 grid gap-5 md:mt-6 md:gap-6 lg:grid-cols-5">
        <section className="poster p-5 md:p-6 md:text-center lg:col-span-3">
          <p className="font-pirate text-3xl text-pri md:text-5xl">WANTED</p>
          <p className="text-xs font-bold uppercase tracking-widest text-mute md:text-sm">
            for tonight’s dinner
          </p>
          <div className="mx-auto mt-4 hidden aspect-[4/3] w-full max-w-sm items-center justify-center border-2 border-line bg-bg text-mute md:flex">
            Dish photo
          </div>
          <h2 className="mt-3 font-display text-2xl md:mt-4 md:text-3xl">
            Crispy black bean quesadilla
          </h2>
          <p className="mt-1 text-mute">Skill: dry-pan searing</p>
          <p className="mt-3 text-sm font-semibold">£1.15 a portion · 12 minutes · 1 pan</p>
          <Link
            href="/cook/black-bean-quesadilla"
            className="mt-5 flex min-h-12 items-center justify-center bg-pri px-5 font-bold text-onpri shadow-[0_3px_0_var(--ink)]"
          >
            Start cooking
          </Link>
        </section>

        <div className="space-y-5 md:space-y-6 lg:col-span-2">
          <section className="poster p-5">
            <h2 className="font-display text-2xl text-sea">Captain’s log</h2>
            {latest ? (
              <>
                <p className="mt-2 font-semibold">{latest.recipes?.name ?? latest.recipe_id}</p>
                <p className="text-sm text-mute">
                  {new Date(latest.created_at).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                  })}{" "}
                  · {latest.hints === "solo" ? "Solo mode" : "Guided mode"}
                </p>
                <p className="mt-2 text-mute">
                  {tip ? `Next time: ${tip}` : "A clean cook. Nothing to fix."}
                </p>
                {latest.notes && <p className="mt-2 break-words italic">“{latest.notes}”</p>}
              </>
            ) : (
              <p className="mt-2 text-mute">
                No cooks yet. Finish a recipe and your notes will show up here.
              </p>
            )}
          </section>

          <section className="poster hidden p-5 md:block">
            <h2 className="font-display text-2xl text-sea">Provisions running low</h2>
            <p className="mt-2 text-mute">The pantry is coming soon.</p>
          </section>
        </div>
      </div>

      <section className="mt-8 md:mt-10">
        <h2 className="font-display text-2xl text-sea md:text-3xl">Your sea chart</h2>
        <p className="mt-1 text-mute">
          Cook a skill {MASTERY_COOKS} times to master it. Make the last one in Solo mode.
        </p>
        <ul className="mt-4 grid gap-3 md:grid-cols-3 md:gap-4">
          {rows.map((s) => (
            <li key={s.name} className="poster p-4">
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
              <div className="mt-3 flex gap-1.5" aria-hidden="true">
                {Array.from({ length: MASTERY_COOKS }).map((_, i) => (
                  <span
                    key={i}
                    className={`h-2 flex-1 ${s.mastered ? "bg-ok" : i < s.cooks ? "bg-pri" : "bg-line"
                      }`}
                  />
                ))}
              </div>
              {s.cooks >= MASTERY_COOKS && !s.mastered && (
                <p className="mt-2 text-sm text-mute">
                  Make your next cook in Solo mode to master it.
                </p>
              )}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

export default function Page() {
  return (
    <>
      <header className="border-b-4 border-double border-line bg-card">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
          <span className="font-pirate text-2xl text-pri md:text-3xl">Kitchen Genie</span>
          <div className="flex items-center gap-2">
            <div className="hidden md:block">
              <Suspense fallback={null}>
                <UserBadge />
              </Suspense>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <Suspense
        fallback={<main className="mx-auto max-w-5xl px-4 py-6 text-mute">Loading your galley…</main>}
      >
        <DashboardBody />
      </Suspense>
      <BottomNav />
    </>
  );
}