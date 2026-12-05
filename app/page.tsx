import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import Reveal from "@/components/Reveal";
import TryIt from "@/components/TryIt";
import { Compass, Island, Waves } from "@/components/Decor";

const steps = [
  {
    n: "1",
    title: "Learn the why",
    text: "Each step starts with a question. You guess first, then see why the answer works, so the idea sticks.",
  },
  {
    n: "2",
    title: "Cook it for real",
    text: "Follow one step at a time with cues to look, listen and smell for, and timers that keep your hands free.",
  },
  {
    n: "3",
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
  { title: "Costs upfront", text: "See what a portion costs before you go shopping." },
  { title: "A short kit list", text: "Every recipe lists exactly the equipment you need." },
  { title: "Swaps that make sense", text: "Missing something? See what does the same job." },
];

const button = "flex min-h-12 items-center justify-center rounded-md px-6 font-bold";
const screen = "flex min-h-[calc(100svh-4rem)] scroll-mt-16 items-center";

export default function Landing() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-line bg-card/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-4">
          <span className="font-display text-2xl text-pri sm:text-3xl">Kitchen Genie</span>
          <nav aria-label="Page sections" className="hidden items-center gap-6 font-semibold md:flex">
            <a href="#how" className="hover:text-pri">How it works</a>
            <a href="#skills" className="hover:text-pri">Skills</a>
            <a href="#students" className="hover:text-pri">For students</a>
          </nav>
          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <ThemeToggle />
            </div>
            <Link href="/signup" className={`${button} bg-pri text-onpri`}>
              Sign up
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className={`${screen} sky relative overflow-hidden`}>
          <div className="mx-auto grid w-full max-w-5xl items-center gap-12 px-4 pb-28 pt-10 md:grid-cols-2">
            <Reveal>
              <h1 className="font-display text-5xl leading-tight md:text-6xl">
                Learn to cook, one skill at a time.
              </h1>
              <p className="mt-4 text-lg text-mute">
                Kitchen Genie teaches the why behind every step, with cues to look for, a timer and
                honest feedback, so you understand what you’re doing and not just what comes next.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/signup" className={`${button} bg-pri text-onpri shadow-[0_3px_0_var(--ink)]`}>
                  Sign up
                </Link>
                <Link href="/cook/black-bean-quesadilla" className={`${button} border-2 border-line bg-card`}>
                  Try a recipe as a guest
                </Link>
              </div>
              <a
                href="#how"
                className="mt-10 inline-flex min-h-11 items-center gap-2 font-semibold text-mute"
              >
                Scroll to see how it works
                <span aria-hidden="true" className="motion-safe:animate-bounce">↓</span>
              </a>
            </Reveal>

            <Reveal delay={200}>
              <div className="relative mx-auto w-full max-w-sm">
                <Compass className="spin-slow absolute -right-20 -top-20 h-72 w-72 text-line" />
                <div aria-hidden="true" className="poster absolute inset-0 rotate-6 opacity-60" />
                <div aria-hidden="true" className="poster absolute inset-0 -rotate-3 opacity-80" />
                <div className="poster bob relative p-6 text-center">
                  <p className="font-display text-5xl text-pri">WANTED</p>
                  <p className="text-sm font-bold uppercase tracking-widest text-mute">
                    for tonight’s dinner
                  </p>
                  <div className="mx-auto mt-4 flex aspect-[4/3] w-full items-center justify-center rounded border-2 border-line bg-bg text-mute">
                    Dish photo
                  </div>
                  <h2 className="mt-4 font-display text-3xl">Crispy black bean quesadilla</h2>
                  <p className="mt-1 text-mute">Skill to master: dry-pan searing</p>
                </div>
              </div>
            </Reveal>
          </div>
          <Waves className="absolute inset-x-0 bottom-0" />
        </section>

        <section id="how" className={`${screen} border-t border-line bg-card`}>
          <div className="mx-auto grid w-full max-w-5xl items-center gap-12 px-4 py-12 lg:grid-cols-2">
            <div>
              <Reveal>
                <h2 className="font-display text-4xl text-sea md:text-5xl">How it works</h2>
              </Reveal>
              <ol className="mt-8 space-y-6">
                {steps.map((s, k) => (
                  <li key={s.n}>
                    <Reveal delay={k * 150} className="flex gap-4">
                      <span
                        aria-hidden="true"
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-pri font-display text-xl text-onpri"
                      >
                        {s.n}
                      </span>
                      <div>
                        <h3 className="font-display text-2xl">{s.title}</h3>
                        <p className="mt-1 text-mute">{s.text}</p>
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
          <div className="mx-auto w-full max-w-5xl px-4 py-12">
            <Reveal>
              <h2 className="font-display text-4xl text-sea md:text-5xl">Islands on your map</h2>
              <p className="mt-2 text-mute">
                Master a skill by cooking it three times, the last one on your own.
              </p>
            </Reveal>
            <div className="relative mt-12">
              <div
                aria-hidden="true"
                className="absolute left-0 right-0 top-8 hidden border-t-4 border-dotted border-line md:block"
              />
              <ul className="relative grid gap-8 md:grid-cols-3">
                {skills.map((s, k) => (
                  <li key={s.name}>
                    <Reveal delay={k * 150}>
                      <div className="flex justify-center md:justify-start">
                        <Island className="h-16 w-20 bg-bg" />
                      </div>
                      <div className="poster mt-3 p-5">
                        <p className="font-display text-2xl">{s.name}</p>
                        <p className="mt-1 text-mute">{s.text}</p>
                        <p className="mt-3 text-sm font-bold text-pri">
                          {s.ready ? "Available now" : "Coming soon"}
                        </p>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="students" className={`${screen} sea-band border-t border-line`}>
          <div className="mx-auto w-full max-w-5xl px-4 py-12">
            <Reveal>
              <h2 className="text-center font-display text-4xl text-sea md:text-5xl">
                Made for student kitchens
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-center text-lg text-mute">
                Small budgets, small kitchens and shared hobs. Kitchen Genie is built around them.
              </p>
            </Reveal>
            <ul className="mt-10 grid gap-4 md:grid-cols-3">
              {perks.map((p, k) => (
                <li key={p.title}>
                  <Reveal delay={k * 150}>
                    <div className="poster p-5">
                      <h3 className="font-display text-2xl">{p.title}</h3>
                      <p className="mt-1 text-mute">{p.text}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={`${screen} sky relative overflow-hidden`}>
          <div className="mx-auto w-full max-w-3xl px-4 pb-28 pt-10 text-center">
            <Reveal>
              <div className="poster p-8">
                <p className="font-display text-5xl text-pri">WANTED</p>
                <h2 className="mt-1 font-display text-4xl md:text-5xl">Ready to set sail?</h2>
                <p className="mt-3 text-mute">
                  Create an account to save your progress and your cook journal.
                </p>
                <Link
                  href="/signup"
                  className={`${button} mx-auto mt-6 max-w-xs bg-pri text-onpri shadow-[0_3px_0_var(--ink)]`}
                >
                  Sign up
                </Link>
                <Link
                  href="/cook/black-bean-quesadilla"
                  className="mt-3 inline-flex min-h-11 items-center font-semibold text-pri underline"
                >
                  or try a recipe as a guest
                </Link>
              </div>
            </Reveal>
          </div>
          <Waves className="absolute inset-x-0 bottom-0" />
        </section>
      </main>

      <footer className="border-t border-line bg-card">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-6">
          <span className="text-sm text-mute">© Kitchen Genie</span>
          <ThemeToggle />
        </div>
      </footer>
    </>
  );
}