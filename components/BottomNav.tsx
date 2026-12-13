"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS, type NavIcon } from "@/lib/nav";

function Icon({ name }: { name: NavIcon }) {
  const props = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
    className: "h-6 w-6",
  };

  if (name === "home") {
    return (
      <svg {...props}>
        <path d="M3 11 12 4l9 7" />
        <path d="M5 10v10h14V10" />
        <path d="M10 20v-6h4v6" />
      </svg>
    );
  }
  if (name === "cook") {
    return (
      <svg {...props}>
        <ellipse cx="11" cy="15" rx="8" ry="5" />
        <path d="M19 13l3-2" />
        <path d="M8 8c-1-2 1-3 1-5 2 1 3 3 2 5" />
      </svg>
    );
  }
  return (
    <svg {...props}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
    </svg>
  );
}

export default function BottomNav() {
  const pathname = usePathname() ?? "";

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-line bg-card pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <ul className="grid grid-cols-3">
        {NAV_ITEMS.map(({ href, label, icon }) => {
          const active = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`relative flex min-h-16 touch-manipulation flex-col items-center justify-center gap-1 px-2 text-sm leading-tight focus-visible:outline-offset-[-4px] ${active ? "bg-bg font-bold text-pri" : "font-semibold text-mute"
                  }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-6 top-0 h-1 ${active ? "bg-pri" : "bg-transparent"}`}
                />
                <Icon name={icon} />
                <span>{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}