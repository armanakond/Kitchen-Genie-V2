import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import Reveal from "@/components/Reveal";
import StepPreview from "@/components/StepPreview";
import HeroDeck from "@/components/HeroDeck";
import SnapRoot from "@/components/SnapRoot";
import SectionDots from "@/components/SectionDots";
import FaqList from "@/components/FaqList";
import FloatField from "@/components/FloatField";
import { Compass, Island, MiniBoat, Ocean, PanIcon } from "@/components/Decor";
import { HeroScene, HeroOcean, HeroFrame } from "@/components/HeroScene";

const sections = [
  { id: "top", label: "Welcome" },
  { id: "how", label: "How it works" },
  { id: "skills", label: "Skills" },
  { id: "students", label: "For students" },
  { id: "faq", label: "Questions" },
  { id: "join", label: "Sign up" },
];

const steps = [
  {
    n: "1",
    when: "Before you cook",
    title: "Learn the why",
    text: "Each step starts with a question. You guess first, then see why the answer works, so the idea sticks.",
  },
  {
    n: "2",
    when: "While you cook",
    title: "Cook it for real",
    text: "Follow one step at a time with cues to look, listen and smell for, and timers that keep your hands free.",
  },
  {
    n: "3",
    when: "After you cook",
    title: "Reflect and repeat",
    text: "Check your result honestly, note what to change, and cook it again with fewer hints each time.",
  },
];

const skills = [
  { name: "Dry-pan searing", text: "Judge pan heat by sight and sound.", ready: true },
  { name: "Boiling and simmering", text: "Know the difference and when it matters.", ready: false },
  { name: "Knife basics", text: "Safe, steady cuts that make prep quick.", ready: false },
];

const perks = [
  { icon: "💷", title: "Costs upfront", text: "See what a portion costs before you go shopping." },
  { icon: "🍳", title: "A short kit list", text: "Every recipe lists exactly the equipment you need." },
  { icon: "🔁", title: "Swaps that make sense", text: "Missing something? See what does the same job." },
];

const faqs = [
  {
    q: "Do I need any cooking experience?",
    a: "Nope. Every skill starts from the basics and explains why each step matters. Start in Guided mode, then switch to Solo once you feel confident.",
  },
  {
    q: "What do I need to start?",
    a: "A hob, a pan and a few cupboard staples. Each recipe lists its kit and ingredients up front, with the cost of a portion.",
  },
  {
    q: "What if I’m missing an ingredient?",
    a: "Every ingredient shows what job it does and a swap that does the same job, so you can adapt without guessing.",
  },
  {
    q: "How do I master a skill?",
    a: "Cook it three times, with the last one in Solo mode. Most recipes take 10 to 25 minutes.",
  },
  {
    q: "Why do I need an account?",
    a: "Your account keeps your progress, your skills and your cook journal, so every cook builds on the last one.",
  },
];

const COOKING_FLOAT = [
  { glyph: "🧂", left: "6%", size: 34, delay: -4, dur: 26, drift: 24 },
  { glyph: "🥄", left: "18%", size: 30, delay: -12, dur: 30, drift: -20 },
  { glyph: "🔥", left: "31%", size: 32, delay: -20, dur: 28, drift: 18 },
  { glyph: "⏱️", left: "47%", size: 30, delay: -8, dur: 32, drift: -16 },
  { glyph: "🍳", left: "62%", size: 36, delay: -16, dur: 27, drift: 22 },
  { glyph: "🧅", left: "76%", size: 32, delay: -2, dur: 31, drift: -24 },
  { glyph: "🌿", left: "90%", size: 34, delay: -24, dur: 29, drift: 14 },
];

const PANTRY_FLOAT = [
  { glyph: "🍅", left: "5%", size: 36, delay: -3, dur: 28, drift: 20 },
  { glyph: "🧄", left: "15%", size: 30, delay: -14, dur: 31, drift: -18 },
  { glyph: "🥕", left: "27%", size: 34, delay: -9, dur: 27, drift: 22 },
  { glyph: "🍋", left: "40%", size: 32, delay: -21, dur: 30, drift: -14 },
  { glyph: "🌶️", left: "53%", size: 30, delay: -6, dur: 29, drift: 16 },
  { glyph: "🥔", left: "66%", size: 34, delay: -17, dur: 32, drift: -22 },
  { glyph: "🍄", left: "78%", size: 32, delay: -11, dur: 26, drift: 18 },
  { glyph: "🧀", left: "91%", size: 34, delay: -1, dur: 30, drift: -12 },
];

const QUESTION_FLOAT = [
  { glyph: "?", left: "8%", size: 64, delay: -5, dur: 30, drift: 18 },
  { glyph: "?", left: "24%", size: 44, delay: -15, dur: 27, drift: -14 },
  { glyph: "?", left: "42%", size: 80, delay: -9, dur: 33, drift: 20 },
  { glyph: "?", left: "60%", size: 52, delay: -21, dur: 29, drift: -18 },
  { glyph: "?", left: "78%", size: 70, delay: -2, dur: 31, drift: 16 },
  { glyph: "!", left: "92%", size: 48, delay: -12, dur: 28, drift: -10 },
];

const SPARKLE_FLOAT = [
  { glyph: "✦", left: "8%", size: 24, delay: -3, dur: 18, drift: 14 },
  { glyph: "✦", left: "20%", size: 18, delay: -9, dur: 21, drift: -12 },
  { glyph: "✦", left: "34%", size: 28, delay: -14, dur: 19, drift: 16 },
  { glyph: "✦", left: "52%", size: 20, delay: -6, dur: 22, drift: -14 },
  { glyph: "✦", left: "68%", size: 26, delay: -11, dur: 20, drift: 12 },
  { glyph: "✦", left: "82%", size: 18, delay: -1, dur: 23, drift: -16 },
  { glyph: "✦", left: "94%", size: 22, delay: -16, dur: 19, drift: 10 },
];

const btn = "inline-flex items-center justify-center rounded-md font-bold transition duration-200";
const screen = "flex min-h-[calc(100svh-4rem)] snap-start items-center";
const pad = "px-4 md:px-10";

export default function Landing() {
  return (
    <>
      <SnapRoot />
      <SectionDots sections={sections} />

      <header className="sticky top-0 z-50 border-b border-line bg-bg/95 backdrop-blur-md">
        <div
          className={`mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 ${pad} md:grid md:grid-cols-[1fr_auto_1fr]`}
        >
          <a href="#top" className="flex items-center gap-2 text-pri">
            <PanIcon className="h-7 w-7" />
            <span className="font-pirate text-2xl sm:text-3xl">Kitchen Genie</span>
          </a>
          <nav aria-label="Page sections" className="hidden items-center gap-1 font-semibold md:flex">
            {[
              ["#how", "How it works"],
              ["#skills", "Skills"],
              ["#students", "For students"],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="rounded-md px-3 py-2 transition hover:bg-card hover:text-pri"
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="flex items-center justify-end gap-2">
            <ThemeToggle />
            <Link
              href="/login"
              className="hidden min-h-11 items-center rounded-md px-3 font-semibold transition hover:text-pri sm:inline-flex"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className={`${btn} min-h-11 bg-pri px-5 text-onpri hover:-translate-y-0.5 hover:shadow-[0_8px_20px_-6px_var(--pri)]`}
            >
              Sign up
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section id="top" className={`${screen} hero-world sky relative isolate overflow-hidden`}>
          <HeroScene />
          <HeroOcean />
          <HeroFrame />

          <div className="relative z-20 mx-auto grid w-full max-w-6xl items-center gap-12 px-4 pb-40 pt-6 md:px-16 lg:grid-cols-[1.05fr_0.95fr]">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-gold/15 px-4 py-1.5 text-sm font-semibold">
                <span aria-hidden="true">🍳</span>
                Built for student kitchens • No fluff, just technique
              </span>
              <h1 className="mt-5 font-display text-5xl leading-[1.05] md:text-6xl">
                Learn to cook,{" "}
                <span className="text-pri underline decoration-gold/70 decoration-4 underline-offset-[10px]">
                  one skill at a time.
                </span>
              </h1>
              <p className="mt-5 max-w-lg text-lg text-ink/80">
                Kitchen Genie teaches the why behind every step, with cues to look for, a timer and
                honest feedback, so you understand what you’re doing and not just what comes next.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/signup"
                  className={`${btn} min-h-12 bg-pri px-6 text-onpri shadow-[0_4px_0_var(--ink)] hover:-translate-y-0.5 hover:shadow-[0_6px_0_var(--ink),0_14px_30px_-8px_var(--pri)]`}
                >
                  Sign up
                </Link>
                <Link
                  href="/login"
                  className={`${btn} min-h-12 border-2 border-ink/25 bg-card/50 px-6 backdrop-blur hover:-translate-y-0.5 hover:border-pri hover:bg-card`}
                >
                  Log in
                </Link>
              </div>
              <ul className="mt-7 flex flex-wrap gap-2 text-sm font-semibold">
                {[
                  ["⏱", "10–25 min recipes"],
                  ["👀", "Sight, sound and smell cues"],
                  ["🔥", "No experience needed"],
                ].map(([icon, label]) => (
                  <li
                    key={label}
                    className="flex items-center gap-2 rounded-full border border-line bg-card/60 px-3 py-1.5 backdrop-blur"
                  >
                    <span aria-hidden="true">{icon}</span>
                    {label}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={200}>
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="deck-glow absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 blur-2xl"
                />
                <Compass className="absolute -right-12 -top-16 h-[24rem] w-[24rem] text-sea opacity-90" />
                <HeroDeck />
              </div>
            </Reveal>
          </div>

          <a
            href="#how"
            className="absolute bottom-28 left-1/2 z-30 hidden -translate-x-1/2 items-center gap-2 rounded-full border border-white/15 bg-[#0b1623]/70 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md transition hover:border-pri/70 hover:bg-[#0b1623]/85 sm:flex"
          >
            Scroll to see how it works
            <span aria-hidden="true" className="motion-safe:animate-bounce">↓</span>
          </a>
        </section>

        <section
          id="how"
          className={`${screen} relative isolate overflow-hidden border-t border-line bg-card`}
        >
          <FloatField items={COOKING_FLOAT} />
          <Compass className="pointer-events-none absolute -left-28 -top-28 h-[30rem] w-[30rem] text-sea opacity-[0.08]" />
          <div
            className={`relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 py-12 lg:grid-cols-2 ${pad}`}
          >
            <div>
              <Reveal from="left">
                <h2 className="font-display text-4xl text-sea md:text-5xl">How it works</h2>
                <p className="mt-2 max-w-md text-ink/80">
                  Three moves, repeated until the skill is yours.
                </p>
              </Reveal>
              <ol className="mt-6 space-y-3">
                {steps.map((s, k) => (
                  <li key={s.n}>
                    <Reveal from="left" delay={150 + k * 150}>
                      <div className="flex gap-4 rounded-xl border border-line bg-bg p-4 transition hover:-translate-y-0.5 hover:border-pri/60">
                        <span
                          aria-hidden="true"
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-pri font-display text-2xl text-onpri"
                        >
                          {s.n}
                        </span>
                        <div>
                          <p className="text-xs font-bold uppercase tracking-widest text-pri">
                            {s.when}
                          </p>
                          <h3 className="font-display text-2xl leading-tight">{s.title}</h3>
                          <p className="mt-1 text-ink/80">{s.text}</p>
                        </div>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>
            <Reveal from="right" delay={200}>
              <StepPreview />
            </Reveal>
          </div>
        </section>

        <section id="skills" className={`${screen} relative isolate overflow-hidden`}>
          <div className={`relative z-10 mx-auto w-full max-w-5xl pb-40 pt-10 ${pad}`}>
            <Reveal>
              <h2 className="font-display text-4xl text-sea md:text-5xl">Islands on your map</h2>
              <p className="mt-2 text-ink/80">
                Master a skill by cooking it three times, the last one on your own.
              </p>
            </Reveal>
            <div className="relative mt-10">
              <div
                aria-hidden="true"
                className="sail-track absolute left-[calc((100%-4rem)/6)] right-[calc((100%-4rem)/6)] top-8 hidden h-0 md:block"
              >
                <svg className="block h-1 w-full overflow-visible">
                  <line
                    x1="0"
                    y1="2"
                    x2="100%"
                    y2="2"
                    stroke="var(--line)"
                    strokeWidth="4"
                    strokeDasharray="2 10"
                    strokeLinecap="round"
                    className="dash-flow"
                  />
                </svg>
                <MiniBoat className="animate-sail absolute -top-8 left-0 h-9 w-10" />
              </div>
              <ul className="relative grid gap-6 md:grid-cols-3 md:gap-8">
                {skills.map((s, k) => (
                  <li key={s.name}>
                    <Reveal from="zoom" delay={k * 150}>
                      <div
                        className="animate-island relative z-10 mx-auto grid h-16 w-24 place-items-center rounded-full bg-bg"
                        style={{ animationDelay: `${k * 0.7}s` }}
                      >
                        <Island className="h-14 w-20" />
                      </div>
                      <div className={`poster mt-3 p-5 ${s.ready ? "" : "opacity-90"}`}>
                        <p className="font-display text-2xl">{s.name}</p>
                        <p className="mt-1 text-ink/80">{s.text}</p>
                        <span
                          className={`mt-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-bold ${s.ready ? "bg-okbg text-okink" : "bg-line/60 text-mute"
                            }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`h-2 w-2 rounded-full ${s.ready ? "bg-ok" : "bg-mute"}`}
                          />
                          {s.ready ? "Available now" : "Coming soon"}
                        </span>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <Ocean id="skills" className="absolute inset-x-0 bottom-0" />
        </section>

        <section
          id="students"
          className={`${screen} sea-band relative isolate overflow-hidden border-t border-line`}
        >
          <FloatField items={PANTRY_FLOAT} />
          <div className={`relative z-10 mx-auto w-full max-w-5xl py-10 ${pad}`}>
            <Reveal>
              <h2 className="text-center font-display text-4xl text-sea md:text-5xl">
                Made for student kitchens
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-center text-lg text-ink/80">
                Small budgets, small kitchens and shared hobs. Kitchen Genie is built around them.
              </p>
            </Reveal>
            <ul className="mt-8 grid items-stretch gap-4 md:grid-cols-3">
              {perks.map((p, k) => (
                <li key={p.title} className="h-full">
                  <Reveal from="zoom" delay={k * 150} className="h-full">
                    <div className="poster lift flex h-full flex-col p-6">
                      <span
                        aria-hidden="true"
                        className="animate-island grid h-12 w-12 place-items-center rounded-xl border-2 border-gold/60 bg-gold/15 text-2xl"
                        style={{ animationDelay: `${k * 0.8}s` }}
                      >
                        {p.icon}
                      </span>
                      <h3 className="mt-4 font-display text-2xl">{p.title}</h3>
                      <p className="mt-1 text-ink/80">{p.text}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          id="faq"
          className={`${screen} relative isolate overflow-hidden border-t border-line bg-card`}
        >
          <FloatField items={QUESTION_FLOAT} className="text-pri" />
          <div
            className={`relative z-10 mx-auto grid w-full max-w-5xl items-center gap-10 py-12 md:grid-cols-[1fr_1.5fr] ${pad}`}
          >
            <Reveal from="left">
              <h2 className="font-display text-4xl text-sea md:text-5xl">Questions, answered</h2>
              <p className="mt-3 text-ink/80">
                The short version of what people ask before they start.
              </p>
            </Reveal>
            <FaqList faqs={faqs} />
          </div>
        </section>
      </main>

      <div className="flex min-h-[calc(100svh-4rem)] snap-start flex-col">
        <section
          id="join"
          aria-labelledby="join-title"
          className="sky relative isolate flex flex-1 items-center overflow-hidden"
        >
          <FloatField items={SPARKLE_FLOAT} className="text-gold" />
          <div className={`relative z-10 mx-auto w-full max-w-2xl pb-32 pt-10 text-center ${pad}`}>
            <Reveal from="zoom">
              <div className="deck-card p-8 md:p-10">
                <p className="font-pirate text-5xl text-pri">WANTED</p>
                <h2 id="join-title" className="mt-1 font-display text-4xl md:text-5xl">
                  Ready to set sail?
                </h2>
                <p className="mx-auto mt-3 max-w-md text-ink/80">
                  Create an account to save your progress and your cook journal.
                </p>
                <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                  <Link
                    href="/signup"
                    className={`${btn} min-h-12 min-w-40 bg-pri px-6 text-onpri shadow-[0_4px_0_var(--ink)] hover:-translate-y-0.5 hover:shadow-[0_6px_0_var(--ink),0_14px_30px_-8px_var(--pri)]`}
                  >
                    Sign up
                  </Link>
                  <Link
                    href="/login"
                    className={`${btn} min-h-12 border-2 border-ink/25 bg-card/60 px-6 hover:-translate-y-0.5 hover:border-pri`}
                  >
                    Log in
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
          <HeroOcean id="join" ship="right" />
        </section>

        <footer className="border-t border-line bg-card">
          <div
            className={`mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2 ${pad}`}
          >
            <span className="text-sm text-mute">© Kitchen Genie</span>
            <nav aria-label="Footer" className="flex flex-wrap gap-x-5 text-sm font-semibold">
              {[
                ["#how", "How it works"],
                ["#skills", "Skills"],
                ["#students", "For students"],
              ].map(([href, label]) => (
                <a
                  key={href}
                  href={href}
                  className="inline-flex min-h-11 items-center text-ink/80 transition hover:text-pri"
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>
        </footer>
      </div>
    </>
  );
}