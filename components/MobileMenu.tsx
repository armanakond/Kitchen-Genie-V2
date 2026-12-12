"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Section = { id: string; label: string };

export default function MobileMenu({ sections }: { sections: Section[] }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((o) => !o)}
        className="grid h-11 w-11 place-items-center border-2 border-line"
      >
        <span aria-hidden="true" className="relative block h-3.5 w-5">
          <span
            className={`absolute left-0 h-0.5 w-5 bg-ink transition-all ${open ? "top-1.5 rotate-45" : "top-0"
              }`}
          />
          <span
            className={`absolute left-0 top-1.5 h-0.5 w-5 bg-ink transition-opacity ${open ? "opacity-0" : ""
              }`}
          />
          <span
            className={`absolute left-0 h-0.5 w-5 bg-ink transition-all ${open ? "top-1.5 -rotate-45" : "top-3"
              }`}
          />
        </span>
      </button>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Menu"
          className="fixed inset-x-0 top-16 z-40 max-h-[calc(100svh-4rem)] overflow-y-auto border-b-2 border-line bg-card p-4 shadow-lg"
        >
          <ul>
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  onClick={() => setOpen(false)}
                  className="flex min-h-12 items-center border-b border-line text-lg font-semibold"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex gap-3">
            <Link
              href="/login"
              className="flex min-h-12 flex-1 items-center justify-center border-2 border-line font-bold"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="flex min-h-12 flex-1 items-center justify-center bg-pri font-bold text-onpri"
            >
              Sign up
            </Link>
          </div>
        </nav>
      )}
    </div>
  );
}