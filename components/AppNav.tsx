"use client";

import { useEffect, useState, type ComponentType } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { AnchorIcon, BookIcon, BulbIcon, CrateIcon, GearIcon, HomeIcon } from "@/components/art/NavIcons";

type Count = { have: number; total: number };
export type NavCounts = {
  spices: Count;
  tools: Count;
  pans: Count;
  skills: { name: string; badge: string }[];
};

type Child = { label: string; href?: string; badge?: string };
type Section = {
  id: string;
  label: string;
  icon: ComponentType<{ className?: string }>;
  href?: string;
  match: string[];
  children?: Child[];
};

function isOn(path: string, match: string[]) {
  return match.some((m) => path === m || path.startsWith(`${m}/`));
}

function childActive(href: string, path: string, zone: string | null) {
  const [base, query] = href.split("?");
  if (base.includes("#")) return false;
  if (path !== base) return false;
  if (query) return new URLSearchParams(query).get("zone") === (zone ?? "spice_rack");
  return true;
}

const badge = (c: Count) => `${c.have}/${c.total}`;

export function SideNav({ counts }: { counts: NavCounts }) {
  const path = usePathname();
  const zone = useSearchParams().get("zone");

  const sections: Section[] = [
    { id: "home", label: "Home", icon: HomeIcon, href: "/dashboard", match: ["/dashboard"] },
    {
      id: "recipes",
      label: "Recipes",
      icon: BookIcon,
      match: ["/recipes", "/cook"],
      children: [
        { label: "All recipes", href: "/recipes" },
        { label: "Tonight’s dinner", href: "/cook/black-bean-quesadilla" },
      ],
    },
    {
      id: "galley",
      label: "Your Galley",
      icon: CrateIcon,
      match: ["/kitchen"],
      children: [
        { label: "Spices", href: "/kitchen?zone=spice_rack", badge: badge(counts.spices) },
        { label: "Tools", href: "/kitchen?zone=drawer", badge: badge(counts.tools) },
        { label: "Cookware", href: "/kitchen?zone=hob", badge: badge(counts.pans) },
      ],
    },
    {
      id: "skills",
      label: "Skills & Kitchen IQ",
      icon: BulbIcon,
      match: [],
      children: [
        ...counts.skills.map((k) => ({ label: k.name, badge: k.badge })),
        { label: "Kitchen IQ", badge: "0/3" },
      ],
    },
    { id: "settings", label: "Settings", icon: GearIcon, href: "/settings", match: ["/settings"] },
  ];

  // Accordion: only one dropdown open at a time. Opening one closes the others.
  const routeSection = sections.find((s) => s.children && isOn(path, s.match))?.id ?? null;
  const [open, setOpen] = useState<string | null>(routeSection);
  useEffect(() => {
    if (routeSection) setOpen(routeSection);
  }, [routeSection]);

  return (
    <nav aria-label="Main" className="grid gap-1 px-3">
      {sections.map((s) => {
        const on = isOn(path, s.match);
        const row = `flex min-h-11 w-full items-center gap-3 rounded-[12px] border px-3 text-left font-semibold transition ${on
            ? "border-pri/40 bg-pri/15 text-pri shadow-[0_0_20px_-8px_var(--pri)]"
            : "border-transparent text-ink/80 hover:bg-line/30 hover:text-ink"
          }`;

        if (!s.children) {
          return (
            <Link
              key={s.id}
              href={s.href!}
              aria-current={on ? "page" : undefined}
              className={row}
            >
              <s.icon className="h-5 w-5 shrink-0" />
              {s.label}
              {on && <AnchorIcon className="ml-auto h-4 w-4" />}
            </Link>
          );
        }

        const isOpen = open === s.id;
        return (
          <div
            key={s.id}
            className={isOpen ? "rounded-[14px] border border-line/70 bg-card/50 p-1" : undefined}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`nav-${s.id}`}
              onClick={() => setOpen(isOpen ? null : s.id)}
              className={row}
            >
              <s.icon className="h-5 w-5 shrink-0" />
              {s.label}
              <span
                aria-hidden
                className={`ml-auto text-xs transition-transform duration-300 motion-reduce:transition-none ${isOpen ? "rotate-180" : ""
                  }`}
              >
                ▾
              </span>
            </button>

            <div
              id={`nav-${s.id}`}
              inert={!isOpen}
              className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
            >
              <div className="min-h-0 overflow-hidden">
                <ul className="mb-1 ml-6 mt-1 grid gap-0.5 border-l border-line pl-3">
                  {s.children.map((c) => {
                    const pill = c.badge && (
                      <span className="rounded-full border border-line px-2 py-0.5 text-xs tabular-nums text-mute">
                        {c.badge}
                      </span>
                    );
                    if (!c.href) {
                      return (
                        <li key={c.label}>
                          <div className="flex min-h-9 items-center justify-between gap-2 px-3 text-sm font-medium text-ink/75">
                            {c.label}
                            {pill}
                          </div>
                        </li>
                      );
                    }
                    const childOn = childActive(c.href, path, zone);
                    return (
                      <li key={c.href}>
                        <Link
                          href={c.href}
                          aria-current={childOn ? "page" : undefined}
                          className={`flex min-h-9 items-center justify-between gap-2 rounded-[10px] px-3 text-sm font-medium transition ${childOn
                              ? "bg-pri/15 text-pri"
                              : "text-ink/75 hover:bg-line/30 hover:text-ink"
                            }`}
                        >
                          {c.label}
                          {pill}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        );
      })}
    </nav>
  );
}

const TABS = [
  { href: "/dashboard", label: "Home", icon: HomeIcon, match: ["/dashboard"] },
  { href: "/recipes", label: "Recipes", icon: BookIcon, match: ["/recipes", "/cook"] },
  { href: "/kitchen", label: "Galley", icon: CrateIcon, match: ["/kitchen"] },
  { href: "/settings", label: "Settings", icon: GearIcon, match: ["/settings"] },
];

export function TabBar() {
  const path = usePathname();
  return (
    <nav
      aria-label="Main"
      className="grid shrink-0 grid-cols-4 border-t border-line bg-card/85 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
    >
      {TABS.map((t) => {
        const on = isOn(path, t.match);
        return (
          <Link
            key={t.href}
            href={t.href}
            aria-current={on ? "page" : undefined}
            className={`flex min-h-14 flex-col items-center justify-center gap-0.5 text-xs font-semibold ${on ? "text-pri" : "text-mute"
              }`}
          >
            <t.icon className="h-6 w-6" />
            {t.label}
          </Link>
        );
      })}
    </nav>
  );
}