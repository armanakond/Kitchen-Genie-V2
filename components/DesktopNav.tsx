"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/lib/nav";

export default function DesktopNav() {
  const pathname = usePathname() ?? "";

  return (
    <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
      {NAV_ITEMS.map(({ href, label }) => {
        const active = pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`px-3 py-2 font-semibold transition ${active
                ? "text-pri underline decoration-2 underline-offset-8"
                : "text-ink/80 hover:text-pri"
              }`}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}