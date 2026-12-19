import { Suspense } from "react";
import Link from "next/link";
import { TabBar } from "@/components/AppNav";
import BrandMark from "@/components/art/Lamp";

export default function AppShell({
  sideNav,
  sideUser,
  barUser,
  children,
}: {
  sideNav: React.ReactNode;
  sideUser: React.ReactNode;
  barUser: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-dvh overflow-hidden bg-bg text-ink">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:bg-pri focus:px-3 focus:py-2 focus:text-onpri"
      >
        Skip to content
      </a>

      {/* Desktop side panel */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-line bg-card/60 backdrop-blur-md md:flex">
        <Link href="/dashboard" aria-label="Kitchen Genie home" className="block px-5 pb-4 pt-5">
          <BrandMark />
        </Link>
        <div className="min-h-0 flex-1 overflow-y-auto">{sideNav}</div>
        <div className="border-t border-line p-4">{sideUser}</div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Phone header */}
        <header className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-line bg-card/70 px-4 backdrop-blur-md md:hidden">
          <Link href="/dashboard" aria-label="Kitchen Genie home" className="block">
            <BrandMark size="sm" />
          </Link>
          {barUser}
        </header>

        <div id="content" className="min-h-0 flex-1 overflow-y-auto">
          {children}
        </div>

        {/* Phone tab bar. It reads the URL, so it has to sit inside Suspense. */}
        <Suspense
          fallback={
            <div
              aria-hidden="true"
              className="h-14 shrink-0 border-t border-line bg-card/85 pb-[env(safe-area-inset-bottom)] md:hidden"
            />
          }
        >
          <TabBar />
        </Suspense>
      </div>
    </div>
  );
}