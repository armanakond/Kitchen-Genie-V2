import Link from "next/link";
import { TabBar } from "@/components/AppNav";
import { LampLogo } from "@/components/art/Art";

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
        <Link href="/dashboard" className="flex items-center gap-2 px-5 pb-5 pt-5 text-pri">
          <LampLogo className="h-8 w-8" />
          <span className="font-pirate text-3xl">Kitchen Genie</span>
        </Link>
        <div className="min-h-0 flex-1 overflow-y-auto">{sideNav}</div>
        <div className="border-t border-line p-4">{sideUser}</div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Phone header */}
        <header className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-line bg-card/70 px-4 backdrop-blur-md md:hidden">
          <Link href="/dashboard" className="flex items-center gap-2 text-pri">
            <LampLogo className="h-7 w-7" />
            <span className="font-pirate text-2xl">Kitchen Genie</span>
          </Link>
          {barUser}
        </header>

        <div id="content" className="min-h-0 flex-1 overflow-y-auto">
          {children}
        </div>

        {/* Phone tab bar */}
        <TabBar />
      </div>
    </div>
  );
}