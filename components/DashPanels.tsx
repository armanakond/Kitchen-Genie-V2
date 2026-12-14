"use client";

import { useState, type ReactNode } from "react";

type Panel = { id: string; title: string; hint?: string; content: ReactNode };

export default function DashPanels({
  panels,
  defaultOpen,
}: {
  panels: Panel[];
  defaultOpen?: string;
}) {
  const [open, setOpen] = useState<string | null>(defaultOpen ?? null);

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-2">
      {panels.map((p) => {
        const isOpen = open === p.id;
        return (
          <section
            key={p.id}
            className={`poster flex min-h-0 flex-col ${isOpen ? "flex-1" : "shrink-0"}`}
          >
            <h2>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`panel-${p.id}`}
                onClick={() => setOpen(isOpen ? null : p.id)}
                className="flex min-h-14 w-full items-center justify-between gap-3 px-4 text-left"
              >
                <span className="min-w-0">
                  <span className="block font-display text-xl text-sea">{p.title}</span>
                  {p.hint && <span className="block truncate text-sm text-mute">{p.hint}</span>}
                </span>
                <span
                  aria-hidden="true"
                  className={`block h-2.5 w-2.5 shrink-0 border-b-2 border-r-2 border-ink transition-transform ${isOpen ? "-rotate-135 translate-y-0.5" : "rotate-45 -translate-y-0.5"
                    }`}
                />
              </button>
            </h2>
            <div
              id={`panel-${p.id}`}
              role="region"
              aria-labelledby={undefined}
              hidden={!isOpen}
              className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-4"
            >
              {p.content}
            </div>
          </section>
        );
      })}
    </div>
  );
}