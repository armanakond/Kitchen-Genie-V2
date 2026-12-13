import { Suspense } from "react";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import UserBadge from "@/components/UserBadge";
import BottomNav from "@/components/BottomNav";
import DesktopNav from "@/components/DesktopNav";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:bg-pri focus:px-4 focus:py-3 focus:font-bold focus:text-onpri"
      >
        Skip to content
      </a>

      <header className="z-30 border-b-4 border-double border-line bg-card md:sticky md:top-0">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 px-4 md:h-16">
          <Link href="/dashboard" className="font-pirate text-2xl text-pri md:text-3xl">
            Kitchen Genie
          </Link>
          <DesktopNav />
          <div className="flex items-center gap-2">
            <div className="hidden md:block">
              <Suspense fallback={null}>
                <UserBadge />
              </Suspense>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <div
        id="main"
        tabIndex={-1}
        className="pb-[calc(5rem+env(safe-area-inset-bottom))] outline-none md:pb-0"
      >
        {children}
      </div>

      <BottomNav />
    </>
  );
}