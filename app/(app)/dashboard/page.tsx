import { Suspense } from "react";
import Link from "next/link";
import DashPanels from "@/components/DashPanels";
import { Compass } from "@/components/Decor";
import {
  Bowl,
  BookQuill,
  ChefHat,
  Chilli,
  CompassRose,
  Crate,
  CuttingBoard,
  Flame,
  Garlic,
  Knife,
  Pan,
  PepperGrinder,
  Pot,
  QuesadillaArt,
  SaltShaker,
  Sparkle,
  Star,
  TinCan,
  Trophy,
  WoodenSpoon,
} from "@/components/art/Art";
import { XMark } from "@/components/art/Scene";
import { MapBackdrop } from "@/components/art/Nautical";
import { HeroFrame, HeroOcean } from "@/components/HeroScene";
import { getAttempts } from "@/lib/progress";
import { getGalleyZones } from "@/lib/kitchen";
import { getUsername } from "@/lib/profile";
import { computePlayer, SKILLS } from "@/lib/gamification";
import { MASTERY_COOKS, skillProgress } from "@/lib/mastery";

const bento =
  "relative overflow-hidden rounded-[20px] border border-line/70 bg-card/70 ring-1 ring-inset ring-white/5 backdrop-blur-md";
const corners = [
  "left-3 top-3 border-l-2 border-t-2",
  "right-3 top-3 border-r-2 border-t-2",
  "bottom-3 left-3 border-b-2 border-l-2",
  "bottom-3 right-3 border-b-2 border-r-2",
];

const GALLEY_GROUPS = [
  { key: "spices", title: "Spices", zone: "spice_rack", icons: [SaltShaker, PepperGrinder, Chilli, Garlic] },
  { key: "tools", title: "Tools", zone: "drawer", icons: [Knife, CuttingBoard, WoodenSpoon, TinCan] },
  { key: "pans", title: "Pans & Bowls", zone: "hob", icons: [Pan, Bowl, Pot, Bowl] },
] as const;

async function DashboardBody() {
  const [attempts, zones, username] = await Promise.all([
    getAttempts(),
    getGalleyZones(),
    getUsername(),
  ]);
  const name = username ?? "chef";
  const player = computePlayer(attempts);
  const latest = attempts[0];
  const tip = latest?.checks.find((c) => !c.passed)?.tip;

  const rows = SKILLS.map((skill) => {
    const mine = attempts.filter((a) => a.recipes?.skill === skill);
    return { name: skill, ...skillProgress(mine) };
  });
  const started = rows.filter((r) => r.cooks > 0).length;
  const galleyPct = zones.total ? Math.round((zones.have / zones.total) * 100) : 0;

  /* ---------- shared bits (phone) ---------- */
  const galleyBar = zones.total > 0 && (
    <div
      role="img"
      aria-label={`${zones.have} of ${zones.total} essentials owned`}
      className="mt-2 h-3 w-full overflow-hidden rounded-full bg-line/60"
    >
      <span
        className="block h-full rounded-full bg-linear-to-r from-pri to-gold"
        style={{ width: `${galleyPct}%` }}
      />
    </div>
  );

  const galleyCard = (
    <div>
      <p className="text-sm text-mute">
        {zones.total
          ? `${zones.have} of ${zones.total} essentials packed`
          : "Check what kit you already own."}
      </p>
      {galleyBar}
      <Link
        href="/kitchen"
        className="mt-3 flex min-h-12 items-center justify-center border-2 border-pri font-bold text-pri transition hover:bg-pri hover:text-onpri"
      >
        Open your galley
      </Link>
    </div>
  );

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
    <ul className="grid gap-3">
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

  /* ---------- desktop pieces ---------- */
  const tiles = [
    { Icon: Pan, value: String(player.cooks), label: "Cooks logged" },
    { Icon: Star, value: `${player.mastered} of ${SKILLS.length}`, label: "Skills mastered" },
    {
      Icon: Crate,
      value: zones.total ? `${zones.have} of ${zones.total}` : "0",
      label: "Essentials packed",
      sub: "Spices, Tools, Pans",
    },
    { Icon: Trophy, value: `Level ${player.level}`, label: player.title },
  ];

  return (
    <>
      {/* Phone: no page scroll. Panels open and scroll inside themselves. */}
      <main className="flex h-full flex-col gap-3 px-4 py-3 md:hidden">
        <div className="shrink-0">
          <h1 className="truncate font-display text-2xl">Welcome back, {name}</h1>
          <p className="flex items-center gap-1.5 text-sm text-mute">
            <Flame className="h-4 w-4" />
            {player.streak} day streak · Level {player.level} {player.title}
          </p>
        </div>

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
              id: "galley",
              title: "Your galley",
              hint: zones.total ? `${zones.have} of ${zones.total} packed` : "Check your kit",
              content: galleyCard,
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

      {/* Desktop: fits the screen, no page scroll */}
      <main className="hero-world relative isolate hidden h-full flex-col overflow-hidden md:flex">
        {/* Backdrop: glow, treasure-map route, clouds */}
        <MapBackdrop />
        <XMark className="pointer-events-none absolute right-[30%] top-5 -z-10 h-5 w-5 text-pri/70" />

        {/* Content block: capped width so the cards stay compact */}
        <div className="relative z-20 mx-auto flex min-h-0 w-full max-w-[1280px] flex-1 flex-col gap-3 px-14 pb-40 pt-9">
          {/* Greeting + stat tiles */}
          <header className="flex shrink-0 flex-wrap items-start justify-between gap-x-6 gap-y-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="flex min-w-0 items-center gap-3 font-display text-3xl leading-tight lg:text-4xl">
                  <ChefHat className="h-10 w-10 shrink-0" />
                  <span className="truncate">Welcome back, {name}</span>
                </h1>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-pri/40 bg-pri/15 px-3 py-1 text-sm font-semibold">
                  <Flame className="h-4 w-4" />
                  {player.streak} Day Streak
                </span>
              </div>
              <p className="mt-1 text-mute">
                What’s on the galley menu today? Ready to level up your kitchen skills?
              </p>
            </div>
            <ul className="flex flex-wrap gap-2">
              {tiles.map((t) => (
                <li
                  key={t.label}
                  className="flex items-center gap-2.5 rounded-[14px] border border-line/70 bg-card/70 px-3.5 py-2 backdrop-blur-md"
                >
                  <t.Icon className="h-8 w-8 shrink-0" />
                  <div>
                    <p className="leading-tight">
                      <span className="font-display text-lg tabular-nums">{t.value}</span>{" "}
                      <span className="text-xs text-mute">{t.label}</span>
                    </p>
                    {t.sub && <p className="text-[11px] leading-tight text-mute">{t.sub}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </header>

          {/* Bento grid: fills the remaining height */}
          <div className="grid min-h-0 flex-1 grid-cols-12 gap-4">
            {/* Featured dish */}
            <section
              className={`${bento} col-span-7 flex min-h-0 flex-col gap-3 p-4 shadow-[0_0_40px_-14px_color-mix(in_srgb,var(--gold)_45%,transparent)]`}
            >
              {corners.map((c) => (
                <span
                  key={c}
                  aria-hidden
                  className={`pointer-events-none absolute h-4 w-4 border-gold/50 ${c}`}
                />
              ))}

              <div className="relative flex shrink-0 items-center justify-between gap-3">
                <p className="inline-flex items-center gap-2 rounded-[8px] border border-line/70 bg-bg/50 px-3 py-1 text-sm font-semibold">
                  <Flame className="h-4 w-4" />
                  <span className="text-pri">FEATURED</span>
                  <span aria-hidden className="text-mute">▸</span>
                  Tonight’s Dinner
                </p>
                <p className="text-sm text-mute">Tonight’s Dinner</p>
              </div>

              {/* Drawn dish. A photo at public/dishes/black-bean-quesadilla.jpg covers it. */}
              <div className="relative min-h-24 flex-1 overflow-hidden rounded-[14px] border border-line/70 bg-linear-to-br from-gold/25 via-pri/10 to-sea/15">
                <div aria-hidden className="absolute inset-0 grid place-items-center p-3">
                  <QuesadillaArt className="h-full max-h-72 w-auto max-w-full" />
                </div>
                <div
                  aria-hidden
                  className="absolute inset-0 bg-[url('/dishes/black-bean-quesadilla.jpg')] bg-cover bg-center"
                />
              </div>

              <div className="relative shrink-0">
                <h2 className="font-display text-2xl">Crispy black bean quesadilla</h2>
                <ul className="mt-2 flex flex-wrap gap-2 text-xs font-semibold">
                  {[
                    "Skill: Dry-pan searing",
                    "£1.15/portion",
                    "12 mins",
                    "1 pan",
                    "Level: Beginner",
                  ].map((t) => (
                    <li key={t} className="rounded-full border border-line/70 bg-bg/50 px-2.5 py-0.5">
                      {t}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/cook/black-bean-quesadilla"
                  className="lift mt-3 flex min-h-12 items-center justify-center gap-2 rounded-[12px] bg-linear-to-r from-pri to-[color-mix(in_srgb,var(--pri)_70%,var(--gold))] px-5 text-lg font-bold text-onpri shadow-[0_6px_24px_-8px_var(--pri)]"
                >
                  <Flame className="h-5 w-5" /> Start Cooking
                </Link>
              </div>
            </section>

            {/* Right stack */}
            <div className="col-span-5 grid min-h-0 grid-rows-2 gap-4">
              {/* Captain's log */}
              <section className={`${bento} flex min-h-0 flex-col p-4`}>
                <Compass className="pointer-events-none absolute -right-8 -top-8 h-36 w-36 text-sea opacity-10" />
                <h2 className="relative flex shrink-0 items-center gap-2 font-display text-xl">
                  <CompassRose className="h-6 w-6" /> Captain’s Log
                </h2>
                <div className="relative mt-1 min-h-0 flex-1 overflow-y-auto">
                  {latest ? (
                    log
                  ) : (
                    <div className="grid h-full content-center justify-items-center gap-1 text-center">
                      <div className="relative grid h-16 w-16 place-items-center">
                        <span
                          aria-hidden
                          className="absolute inset-0 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--gold)_35%,transparent),transparent_70%)]"
                        />
                        <BookQuill className="relative h-14 w-14" />
                        <Sparkle className="absolute -right-2 top-0 h-4 w-4" />
                        <Sparkle className="absolute -left-2 bottom-1 h-3 w-3" />
                      </div>
                      <p className="font-display text-lg">Unlock Your First Cook</p>
                      <p className="text-sm text-mute">
                        Complete tonight’s quesadilla to earn your first badge!
                      </p>
                    </div>
                  )}
                </div>
                <Link
                  href="/kitchen?zone=spice_rack"
                  className="lift relative mt-2 flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-[10px] border border-line bg-bg/50 px-3 text-sm font-semibold transition hover:border-pri"
                >
                  <Flame className="h-4 w-4" /> Daily Challenge: Spice Matcher{" "}
                  <span className="text-gold">(+50 XP)</span>
                </Link>
              </section>

              {/* Your galley */}
              <section className={`${bento} flex min-h-0 flex-col gap-2 overflow-y-auto p-4`}>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="flex items-center gap-2 font-display text-xl">
                    <Crate className="h-6 w-6" /> Your Galley
                  </h2>
                  <p className="text-sm tabular-nums text-mute">
                    {zones.have} of {zones.total} packed
                  </p>
                </div>

                <ul className="grid grid-cols-3 gap-2">
                  {GALLEY_GROUPS.map((g) => (
                    <li key={g.key}>
                      <Link
                        href={`/kitchen?zone=${g.zone}`}
                        className="lift block h-full rounded-[12px] border border-line/70 bg-bg/40 p-2.5 transition hover:border-pri"
                      >
                        <p className="text-sm font-semibold">{g.title}</p>
                        <p className="text-xs tabular-nums text-mute">
                          {zones[g.key].have}/{zones[g.key].total} packed
                        </p>
                        <div aria-hidden className="mt-1.5 flex flex-wrap gap-1">
                          {g.icons.map((Icon, i) => (
                            <span
                              key={i}
                              className="grid h-8 w-8 place-items-center rounded-[8px] border border-line/70 bg-card/60"
                            >
                              <Icon className="h-6 w-6" />
                            </span>
                          ))}
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/kitchen"
                  className="lift mt-auto flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-[10px] border border-line bg-bg/50 font-semibold transition hover:border-pri hover:text-pri"
                >
                  Open Your Galley <span aria-hidden>→</span>
                </Link>
              </section>
            </div>
          </div>

        </div>

        {/* Same sea, ship and map frame as the landing page hero */}
        <HeroOcean id="dash" />
        <HeroFrame />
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