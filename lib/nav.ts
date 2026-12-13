export const NAV_ITEMS = [
  { href: "/dashboard", label: "Home", icon: "home" },
  { href: "/cook", label: "Cook", icon: "cook" },
  { href: "/account", label: "Account", icon: "account" },
] as const;

export type NavIcon = (typeof NAV_ITEMS)[number]["icon"];