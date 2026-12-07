"use client";

export default function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const current =
      root.getAttribute("data-theme") ??
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch { }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle light and dark mode"
      className="min-h-11 rounded-full border-2 border-line px-3 text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:border-pri sm:px-4"
    >
      <span className="to-dark">
        <span aria-hidden="true" className="sm:hidden">🌙</span>
        <span className="hidden sm:inline">Dark mode</span>
      </span>
      <span className="to-light">
        <span aria-hidden="true" className="sm:hidden">☀️</span>
        <span className="hidden sm:inline">Light mode</span>
      </span>
    </button>
  );
}