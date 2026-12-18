import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import Reveal from "@/components/Reveal";
import StepPreview from "@/components/StepPreview";
import HeroDeck from "@/components/HeroDeck";
import SectionDots from "@/components/SectionDots";
import MobileMenu from "@/components/MobileMenu";
import MobileCta from "@/components/MobileCta";
import FaqList from "@/components/FaqList";
import BrandLogo from "@/components/BrandLogo";
import Voyage from "@/components/art/Voyage";
import BrandMark, { LampIcon } from "@/components/art/Lamp";
import { Embers, PerkArt } from "@/components/art/Ambient";
import { GoldDivider, LuxFaqBackdrop, LuxHowBackdrop, NightLuxe } from "@/components/art/Luxe";
import { SkillsMap, SkillsMapBackdrop } from "@/components/art/MapScenes";
import { GoldFrame, StudentsBackdrop } from "@/components/art/NightScenes";
import { Compass } from "@/components/Decor";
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
    when: "Before",
    title: "Get set",
    text: "Tick off your ingredients and kit. Missing something? Each one has a swap.",
  },
  {
    n: "2",
    when: "During",
    title: "Cook along",
    text: "One step at a time, with a timer and what to look for. If it goes wrong, the fix is right there.",
  },
  {
    n: "3",
    when: "After",
    title: "Check and improve",
    text: "Say how it went. We save your notes and tell you what to change next time.",
  },
];

const skills = [
  { name: "Dry-pan searing", text: "Know when your pan is hot enough.", ready: true },
  { name: "Boiling and simmering", text: "Know the difference and when to use each.", ready: false },
  { name: "Knife basics", text: "Safe, steady cuts that make prep quick.", ready: false },
];

const perks = [
  { n: "01", kind: "cost" as const, title: "Costs upfront", text: "See what a portion costs before you shop." },
  { n: "02", kind: "kit" as const, title: "Short kit list", text: "Every recipe lists exactly what you need." },
  { n: "03", kind: "swap" as const, title: "Easy swaps", text: "Missing something? See what you can use instead." },
];

const faqs = [
  {
    q: "Do I need any cooking experience?",
    a: "No. Every recipe starts from the basics and tells you what to look for at each step.",
  },
  {
    q: "What do I need to start?",
    a: "A hob, a pan and a few cupboard staples. Each recipe lists its kit and ingredients first, with the cost of a portion.",
  },
  {
    q: "What if I’m missing an ingredient?",
    a: "Every ingredient shows something you can use instead.",
  },
  {
    q: "How do I master a skill?",
    a: "Cook it 3 times. Make the last one with the tips switched off (Solo mode).",
  },
  {
    q: "Why do I need an account?",
    a: "It saves your progress and your cook journal, so each cook builds on the last one.",
  },
];

const btn = "inline-flex items-center justify-center font-bold transition duration-200";
const screen = "flex scroll-mt-16 items-center py-4 md:min-h-[calc(100svh-4rem)] md:py-0";
const pad = "px-4 md:px-10";

export default function Landing() {
  return (
    <>
      <SectionDots sections={sections} />
      <MobileCta />
      <Voyage />

      <header className="sticky top-0 z-50 border-b border-gold/25 bg-bg">
        <div
          className={`mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 ${pad} lg:grid lg:grid-cols-[1fr_auto_1fr]`}
        >
          <a href="#top" aria-label="Kitchen Genie, back to top" className="flex items-center">
            <BrandMark />
          </a>
          <nav aria-label="Page sections" className="hidden items-center gap-1 font-semibold lg:flex">
            {[
              ["#how", "How it works"],
              ["#skills", "Skills"],
              ["#students", "For students"],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="px-3 py-2 transition hover:bg-card hover:text-pri"
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="flex items-center justify-end gap-2">
            <ThemeToggle />
            <Link
              href="/login"
              className="hidden min-h-11 items-center px-3 font-semibold transition hover:text-pri sm:inline-flex"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="hidden min-h-11 items-center justify-center bg-pri px-5 font-bold text-onpri transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_-6px_var(--pri)] sm:inline-flex"
            >
              Sign up
            </Link>
            <MobileMenu sections={sections} />
          </div>
        </div>
      </header>

      <main>
        <section id="top" className={`${screen} hero-world sky relative isolate overflow-hidden`}>
          <HeroScene />
          <HeroOcean />
          <HeroFrame />

          <div className="relative z-20 mx-auto grid w-full max-w-6xl items-center gap-10 px-4 pb-40 pt-6 md:gap-12 md:px-16 lg:grid-cols-[1.05fr_0.95fr]">
            <Reveal>
              <span className="inline-flex items-center gap-2 border border-gold/50 bg-gold/15 px-3 py-1.5 text-sm font-semibold">
                Built for student kitchens
              </span>
              <h1 className="mt-5 font-display text-4xl leading-[1.05] sm:text-5xl md:text-6xl">
                Learn to cook,{" "}
                <span className="text-pri underline decoration-gold/70 decoration-4 underline-offset-[10px]">
                  one skill at a time.
                </span>
              </h1>
              <p className="mt-5 max-w-lg text-base text-ink/80 md:text-lg">
                Simple steps, a timer, and what to look for. If something goes wrong, we show you
                how to fix it.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/signup"
                  className={`${btn} min-h-12 w-full bg-pri px-6 text-onpri shadow-[0_4px_0_var(--ink)] hover:-translate-y-0.5 hover:shadow-[0_6px_0_var(--ink),0_14px_30px_-8px_var(--pri)] sm:w-auto`}
                >
                  Sign up
                </Link>
                <Link
                  href="/login"
                  className={`${btn} min-h-12 w-full border-2 border-ink/25 bg-card/80 px-6 hover:-translate-y-0.5 hover:border-pri hover:bg-card sm:w-auto`}
                >
                  Log in
                </Link>
              </div>
              <ul className="mt-7 flex flex-wrap gap-2 text-sm font-semibold">
                {["10–25 min recipes", "What to look for at every step", "No experience needed"].map(
                  (label) => (
                    <li key={label} className="border border-line bg-card/80 px-3 py-1.5">
                      {label}
                    </li>
                  )
                )}
              </ul>
            </Reveal>

            <Reveal delay={200}>
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="deck-glow absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 blur-2xl md:h-[30rem] md:w-[30rem]"
                />
                <Compass className="absolute -right-8 -top-10 h-64 w-64 text-sea opacity-90 md:-right-12 md:-top-16 md:h-[24rem] md:w-[24rem]" />
                <HeroDeck />
              </div>
            </Reveal>
          </div>

          <a
            href="#how"
            className="absolute bottom-28 left-1/2 z-30 hidden -translate-x-1/2 items-center gap-2 border border-white/15 bg-[#0b1623]/90 px-4 py-2 text-sm font-semibold text-white transition hover:border-pri/70 sm:flex"
          >
            Scroll to see how it works
            <span aria-hidden="true" className="motion-safe:animate-bounce">↓</span>
          </a>
        </section>

        <section
          id="how"
          className={`${screen} lx-defer relative isolate overflow-hidden border-t border-gold/25 bg-card`}
        >
          <LuxHowBackdrop />
          <Embers count={6} seed={2} className="hidden md:block" />
          <Compass className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 text-sea opacity-[0.08] md:-left-28 md:-top-28 md:h-[30rem] md:w-[30rem]" />
          <div
            className={`relative z-10 mx-auto grid w-full max-w-6xl items-center gap-8 py-10 md:gap-10 md:py-12 lg:grid-cols-2 ${pad}`}
          >
            <div>
              <Reveal from="left">
                <h2 className="lx-gold-text font-display text-3xl md:text-5xl">How it works</h2>
                <GoldDivider className="mt-3 w-40" />
                <p className="mt-3 max-w-md text-ink/80">Three simple parts.</p>
              </Reveal>
              <ol className="relative mt-6 space-y-3 pl-7">
                <div aria-hidden="true" className="absolute bottom-7 left-[0.45rem] top-7 w-0 border-l-2 border-dashed border-pri/40">
                  <span className="lx-travel absolute left-0 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-gold shadow-[0_0_12px_var(--gold)]" />
                </div>
                {steps.map((s, k) => (
                  <li key={s.n} className="relative">
                    <span
                      aria-hidden="true"
                      className="lx-pulse absolute -left-[1.6rem] top-7 h-3 w-3 rounded-full bg-pri"
                      style={{ animationDelay: `${k * 0.8}s` }}
                    />
                    <Reveal from="left" delay={150 + k * 150}>
                      <div className="lx-card flex gap-4 p-4 transition hover:-translate-y-0.5">
                        <span
                          aria-hidden="true"
                          className="lx-gold-text min-w-9 font-display text-4xl leading-none"
                        >
                          {["I", "II", "III"][k]}
                        </span>
                        <div>
                          <p className="text-xs font-bold uppercase tracking-widest text-mute">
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
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="deck-glow absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 opacity-70 blur-2xl"
                />
                <div className="relative">
                  <StepPreview />
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="skills" className={`${screen} lx-defer relative isolate overflow-hidden border-t border-gold/25`}>
          <SkillsMapBackdrop />
          <SkillsMap skills={skills} />
        </section>

        <section
          id="students"
          className={`${screen} lx-defer relative isolate overflow-hidden border-t border-gold/25`}
        >
          <StudentsBackdrop />
          <div className={`relative z-10 mx-auto w-full max-w-5xl py-10 ${pad}`}>
            <Reveal>
              <h2 className="lx-gold-text text-center font-display text-3xl md:text-5xl">
                Made for student kitchens
              </h2>
              <GoldDivider className="mx-auto mt-4 w-56" />
              <p className="mx-auto mt-3 max-w-2xl text-center text-base text-ink/80 md:text-lg">
                Small budgets, small kitchens, shared hobs.
              </p>
            </Reveal>
            <ul className="mt-10 grid items-stretch gap-5 md:grid-cols-3">
              {perks.map((p, k) => (
                <li key={p.title} className="h-full">
                  <Reveal from="zoom" delay={k * 150} className="h-full">
                    <div
                      className={`lift h-full rounded-2xl p-px ${k === 1
                          ? "bg-linear-to-b from-gold/80 via-gold/15 to-gold/80 shadow-[0_-12px_32px_-16px_var(--gold),0_12px_32px_-16px_var(--gold)]"
                          : "bg-linear-to-b from-pri/80 via-pri/15 to-pri/80 shadow-[0_-12px_32px_-16px_var(--pri),0_12px_32px_-16px_var(--pri)]"
                        }`}
                    >
                      <div className="relative h-full rounded-[15px] bg-card p-6">
                        <PerkArt kind={p.kind} className="absolute right-5 top-5 h-12 w-12 text-pri md:h-14 md:w-14" />
                        <p className="font-display text-4xl leading-none text-pri">{p.n}</p>
                        <h3 className="mt-3 font-display text-2xl">{p.title}</h3>
                        <p className="mt-1 text-ink/80">{p.text}</p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          id="faq"
          className={`${screen} lx-defer relative isolate overflow-hidden border-t border-gold/25 bg-card`}
        >
          <LuxFaqBackdrop />
          <div
            className={`relative z-10 mx-auto grid w-full max-w-5xl items-center gap-8 py-10 md:gap-10 md:py-12 md:grid-cols-[1fr_1.5fr] ${pad}`}
          >
            <Reveal from="left">
              <h2 className="lx-gold-text font-display text-3xl md:text-5xl">Questions, answered</h2>
              <GoldDivider className="mt-4 w-40" />
              <p className="mt-3 text-ink/80">What people ask before they start.</p>
            </Reveal>
            <FaqList faqs={faqs} />
          </div>
        </section>
      </main>

      <div className="flex flex-col md:min-h-[calc(100svh-4rem)]">
        <section
          id="join"
          aria-labelledby="join-title"
          className="lx-night relative isolate flex flex-1 scroll-mt-16 items-center overflow-hidden"
        >
          <NightLuxe />
          <div className={`relative z-10 mx-auto w-full max-w-2xl pb-36 pt-12 text-center ${pad}`}>
            <Reveal from="zoom">
              <div className="drop-shadow-[0_24px_50px_rgba(0,0,0,0.45)]">
                <div className="lx-notch relative bg-card p-6 md:p-10">
                  <GoldFrame />
                  <BrandLogo className="mx-auto mb-2 h-28 w-auto md:h-36" />
                  <p className="font-pirate text-4xl text-pri md:text-5xl">WANTED</p>
                  <h2 id="join-title" className="mt-1 font-display text-3xl md:text-5xl">
                    Ready to set sail?
                  </h2>
                  <p className="mx-auto mt-3 max-w-md text-ink/80">
                    Create an account to save your progress and your cook journal.
                  </p>
                  <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
                    <Link
                      href="/signup"
                      className={`${btn} group min-h-12 gap-2 rounded-[8px] bg-linear-to-b from-pri to-[color-mix(in_srgb,var(--pri)_78%,black)] px-8 text-onpri shadow-[inset_0_1px_0_rgb(255_255_255/0.28),0_12px_26px_-10px_var(--pri)] hover:-translate-y-0.5 hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.28),0_16px_32px_-10px_var(--pri)] sm:min-w-44`}
                    >
                      Sign up
                      <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                    </Link>
                    <Link
                      href="/login"
                      className={`${btn} min-h-12 rounded-[8px] border border-gold/60 bg-transparent px-8 text-ink hover:-translate-y-0.5 hover:border-gold hover:bg-gold/10`}
                    >
                      Log in
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
          <HeroOcean id="join" ship="right" />
        </section>

        <footer className="border-t border-gold/25 bg-card">
          <div
            className={`mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-1 pb-16 pt-2 md:pb-2 ${pad}`}
          >
            <span className="flex items-center gap-2 text-sm text-mute">
              <LampIcon mono className="h-6 w-6" />© 2026 Kitchen Genie
            </span>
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