import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import Reveal from "@/components/Reveal";
import TryIt from "@/components/TryIt";
import HeroDeck from "@/components/HeroDeck";
import SnapRoot from "@/components/SnapRoot";
import SectionDots from "@/components/SectionDots";
import FaqList from "@/components/FaqList";
import { Compass, Island, Ocean, PanIcon } from "@/components/Decor";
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
    q: "Do I need an account?",
    a: "No. Try any recipe as a guest. An account will save your progress and your cook journal.",
  },
];

const btn = "inline-flex items-center justify-center rounded-md font-bold transition duration-200";
const screen = "flex min-h-[calc(100svh-4rem)] snap-start items-center";
const pad = "px-4 md:px-10";

export default function Landing() {
  return (
    <>
      <SnapRoot />
      <SectionDots sections={sections} />

      <header className="sticky top-0 z-20 border-b border-line bg-bg/70 backdrop-blur-md">
        <div
          className={`mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 ${pad} md:grid md:grid-cols-[1fr_auto_1fr]`}
        >
          <a href="#top" className="flex items-center gap-2 text-pri">
            <PanIcon className="h-7 w-7" />
            <span className="font-display text-2xl sm:text-3xl">Kitchen Genie</span>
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
              href="/signup"
              className={`${btn} min-h-11 bg-pri px-5 text-onpri hover:-translate-y-0.5 hover:shadow-[0_8px_20px_-6px_var(--pri)]`}
            >
              Sign up
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section id="top" className={`${screen} hero-world sky relative overflow-hidden`}>
          <HeroScene />
          <HeroOcean />
          <HeroFrame />

          <div className="relative z-20 mx-auto grid w-full max-w-6xl items-center gap-12 px-4 pb-40 pt-6 md:px-16 lg:grid-cols-[1.05fr_0.95fr]">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-gold/15 px-4 py-1.5 text-sm font-semibold">
                <span aria-hidden="true">🍳</span>
                Built for student kitchens • No fluff, just technique
              </span>
              <h1 className="mt-5 font-display text-6xl leading-[1.02] md:text-7xl">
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
                  href="/cook/black-bean-quesadilla"
                  className={`${btn} min-h-12 bg-pri px-6 text-onpri shadow-[0_4px_0_var(--ink)] hover:-translate-y-0.5 hover:shadow-[0_6px_0_var(--ink),0_14px_30px_-8px_var(--pri)]`}
                >
                  Try a recipe as a guest
                </Link>
                <Link
                  href="/signup"
                  className={`${btn} min-h-12 border-2 border-ink/25 bg-card/50 px-6 backdrop-blur hover:-translate-y-0.5 hover:border-pri hover:bg-card`}
                >
                  Sign up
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

        <section id="how" className={`${screen} border-t border-line bg-card`}>
          <div
            className={`mx-auto grid w-full max-w-6xl items-center gap-10 py-12 lg:grid-cols-2 ${pad}`}
          >
            <div>
              <Reveal>
                <h2 className="font-display text-4xl text-sea md:text-5xl">How it works</h2>
                <p className="mt-2 max-w-md text-ink/80">
                  Three moves, repeated until the skill is yours.
                </p>
              </Reveal>
              <ol className="mt-6 space-y-3">
                {steps.map((s, k) => (
                  <li key={s.n}>
                    <Reveal delay={k * 150}>
                      <div className="flex gap-4 rounded-xl border border-line bg-bg/60 p-4 transition hover:border-pri/60">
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
            <Reveal delay={200}>
              <TryIt />
            </Reveal>
          </div>
        </section>

        <section id="skills" className={screen}>
          <div className={`mx-auto w-full max-w-5xl py-10 ${pad}`}>
            <Reveal>
              <h2 className="font-display text-4xl text-sea md:text-5xl">Islands on your map</h2>
              <p className="mt-2 text-ink/80">
                Master a skill by cooking it three times, the last one on your own.
              </p>
            </Reveal>
            <div className="relative mt-8">
              <div
                aria-hidden="true"
                className="absolute left-[calc((100%-4rem)/6)] right-[calc((100%-4rem)/6)] top-8 hidden border-t-4 border-dotted border-line md:block"
              />
              <ul className="relative grid gap-6 md:grid-cols-3 md:gap-8">
                {skills.map((s, k) => {
                  const card = (
                    <>
                      <div className="relative z-10 mx-auto grid h-16 w-24 place-items-center rounded-full bg-bg">
                        <Island className="h-14 w-20" />
                      </div>
                      <div className={`poster mt-3 p-5 ${s.ready ? "lift" : "opacity-90"}`}>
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
                    </>
                  );
                  return (
                    <li key={s.name}>
                      <Reveal delay={k * 150}>
                        {s.ready ? (
                          <Link href="/cook/black-bean-quesadilla" className="block">
                            {card}
                          </Link>
                        ) : (
                          <div>{card}</div>
                        )}
                      </Reveal>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>

        <section id="students" className={`${screen} sea-band border-t border-line`}>
          <div className={`mx-auto w-full max-w-5xl py-10 ${pad}`}>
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
                  <Reveal delay={k * 150} className="h-full">
                    <div className="poster lift flex h-full flex-col p-6">
                      <span
                        aria-hidden="true"
                        className="grid h-12 w-12 place-items-center rounded-xl border-2 border-gold/60 bg-gold/15 text-2xl"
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

        <section id="faq" className={`${screen} border-t border-line bg-card`}>
          <div
            className={`mx-auto grid w-full max-w-5xl items-center gap-10 py-12 md:grid-cols-[1fr_1.5fr] ${pad}`}
          >
            <Reveal>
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
          className="sky relative flex flex-1 items-center overflow-hidden"
        >
          <div className={`mx-auto w-full max-w-2xl pb-32 pt-10 text-center ${pad}`}>
            <Reveal>
              <div className="deck-card p-8 md:p-10">
                <p className="font-display text-5xl text-pri">WANTED</p>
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
                    href="/cook/black-bean-quesadilla"
                    className={`${btn} min-h-12 border-2 border-ink/25 bg-card/60 px-6 hover:-translate-y-0.5 hover:border-pri`}
                  >
                    Try a recipe as a guest
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
          <Ocean id="join" className="absolute inset-x-0 bottom-0" />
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