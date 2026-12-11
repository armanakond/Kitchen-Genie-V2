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
      className="fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 border-2 border-line bg-card/95 py-1 backdrop-blur-md md:block"
    >
      <ul>
        {sections.map((s) => {
          const on = active === s.id;
          return (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={on ? "true" : undefined}
                className={`group flex min-h-9 items-center gap-2 px-3 text-sm font-semibold transition ${on ? "text-pri" : "text-mute hover:text-ink"
                  }`}
              >
                <span className={`block h-2 w-2 ${on ? "bg-pri" : "bg-line group-hover:bg-mute"}`} />
                <span className={on ? "inline" : "hidden group-hover:inline group-focus-visible:inline"}>
                  {s.label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}