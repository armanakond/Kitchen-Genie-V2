"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function MobileCta() {
  const [pastHero, setPastHero] = useState(false);
  const [atJoin, setAtJoin] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    const join = document.getElementById("join");
    const observers: IntersectionObserver[] = [];

    if (hero) {
      const io = new IntersectionObserver(([entry]) => {
        if (entry) setPastHero(!entry.isIntersecting);
      });
      io.observe(hero);
      observers.push(io);
    }
    if (join) {
      const io = new IntersectionObserver(([entry]) => {
        if (entry) setAtJoin(entry.isIntersecting);
      });
      io.observe(join);
      observers.push(io);
    }
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const visible = pastHero && !atJoin;

  return (
    <div
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t-2 border-line bg-card/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md transition-transform duration-300 md:hidden ${visible ? "translate-y-0" : "translate-y-full"
        }`}
    >
      <Link
        href="/signup"
        className="flex min-h-12 flex-[2] items-center justify-center bg-pri font-bold text-onpri"
      >
        Sign up
      </Link>
      <Link
        href="/login"
        className="flex min-h-12 flex-1 items-center justify-center border-2 border-line font-bold"
      >
        Log in
      </Link>
    </div>
  );
}