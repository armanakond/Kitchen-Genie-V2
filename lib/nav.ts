export const NAV_ITEMS = [
  { href: "/dashboard", label: "Home", icon: "home", match: ["/dashboard"] },
  { href: "/recipes", label: "Recipes", icon: "recipes", match: ["/recipes", "/cook"] },
  { href: "/settings", label: "Settings", icon: "settings", match: ["/settings"] },
] as const;

export type NavIcon = (typeof NAV_ITEMS)[number]["icon"];

export function isActive(pathname: string, match: readonly string[]) {
  return match.some((m) => pathname === m || pathname.startsWith(`${m}/`));
}