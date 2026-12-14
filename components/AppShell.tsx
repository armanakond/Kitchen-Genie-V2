"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import BottomNav from "@/components/BottomNav";
import DesktopNav from "@/components/DesktopNav";
import ThemeToggle from "@/components/ThemeToggle";

export default function AppShell({
  userBadge,
  children,
}: {
  userBadge: ReactNode;
  children: ReactNode;
}) {
  const pathname = usePathname() ?? "";
  const immersive = pathname.startsWith("/cook/");

  return (
    <div className="flex h-dvh flex-col md:block md:h-auto">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:bg-pri focus:px-4 focus:py-3 focus:font-bold focus:text-onpri"
      >
        Skip to content
      </a>

      <header
        className={`z-30 shrink-0 border-b-4 border-double border-line bg-card md:sticky md:top-0 ${immersive ? "hidden md:block" : ""
          }`}
      >
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 px-4 md:h-16">
          <Link href="/dashboard" className="font-pirate text-2xl text-pri md:text-3xl">
            Kitchen Genie
          </Link>
          <DesktopNav />
          <div className="hidden items-center gap-2 md:flex">
            {userBadge}
            <ThemeToggle />
          </div>
        </div>
      </header>

      <div
        id="main"
        tabIndex={-1}
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain outline-none md:overflow-visible"
      >
        {children}
      </div>

      {!immersive && <BottomNav />}
    </div>
  );
}