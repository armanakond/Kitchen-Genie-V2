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
      aria-label="Jump to section"
      className="fixed right-4 top-1/2 z-40 hidden w-40 -translate-y-1/2 border-2 border-line bg-card/95 py-1 backdrop-blur-md xl:block"
    >
      <ul>
        {sections.map((s) => {
          const on = active === s.id;
          return (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={on ? "true" : undefined}
                className={`flex min-h-10 items-center gap-3 px-3 text-sm font-semibold transition-colors ${on ? "bg-bg text-pri" : "text-mute hover:bg-bg hover:text-ink"
                  }`}
              >
                <span
                  aria-hidden="true"
                  className={`block h-2 w-2 shrink-0 ${on ? "bg-pri" : "bg-line"}`}
                />
                <span className="truncate">{s.label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}