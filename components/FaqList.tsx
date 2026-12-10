"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";

type Faq = { q: string; a: string };

export default function FaqList({ faqs }: { faqs: Faq[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {faqs.map((f, k) => {
        const isOpen = open === k;
        return (
          <Reveal key={f.q} delay={k * 100}>
            <div className="poster">
              <h3>
                <button
                  type="button"
                  id={`faq-q-${k}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-a-${k}`}
                  onClick={() => setOpen(isOpen ? null : k)}
                  className="flex min-h-14 w-full items-center justify-between gap-4 px-4 py-3 text-left font-semibold"
                >
                  {f.q}
                  <span
                    aria-hidden="true"
                    className={`relative h-8 w-8 shrink-0 rounded-full border-2 border-pri transition-transform duration-300 motion-reduce:transition-none ${isOpen ? "rotate-45" : ""
                      }`}
                  >
                    <span className="absolute left-1/2 top-1/2 h-0.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded bg-pri" />
                    <span className="absolute left-1/2 top-1/2 h-3.5 w-0.5 -translate-x-1/2 -translate-y-1/2 rounded bg-pri" />
                  </span>
                </button>
              </h3>
              <div
                id={`faq-a-${k}`}
                role="region"
                aria-labelledby={`faq-q-${k}`}
                inert={!isOpen}
                className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
              >
                <div className="overflow-hidden">
                  <p className="px-4 pb-4 text-ink/80">{f.a}</p>
                </div>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}