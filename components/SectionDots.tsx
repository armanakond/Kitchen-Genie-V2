"use client";

import { useEffect, useState } from "react";

type Section = { id: string; label: string };

export default function SectionDots({ sections }: { sections: Section[] }) {
  const [active, setActive] = useState(sections[0]?.id ?? "");

  useEffect(() => {
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter((e): e is HTMLElement => e !== null);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [sections]);

  return (
    <nav
      aria-label="Section progress"
      className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-3 md:flex"
    >
      {sections.map((s) => (
        <a
          key={s.id}
          href={`#${s.id}`}
          aria-label={s.label}
          aria-current={active === s.id ? "true" : undefined}
          className="group relative flex h-5 w-5 items-center justify-center"
        >
          <span className="pointer-events-none absolute right-8 whitespace-nowrap rounded bg-ink px-2 py-1 text-xs font-semibold text-bg opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
            {s.label}
          </span>
          <span
            className={`block rounded-full border-2 border-pri transition-all ${active === s.id ? "h-3.5 w-3.5 bg-pri" : "h-2.5 w-2.5 bg-transparent"
              }`}
          />
        </a>
      ))}
    </nav>
  );
}