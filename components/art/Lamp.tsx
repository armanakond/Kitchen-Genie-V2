import { useId } from "react";

type P = { className?: string; mono?: boolean };

// A saucepan that is also a genie lamp: lid with a finial, a long saucepan handle on the
// left, a lamp spout on the right with a curl of smoke. Gold by default; `mono` gives a
// single-colour outline (uses currentColor) for tiny uses like the footer.
export function LampIcon({ className, mono = false }: P) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");

  if (mono) {
    return (
      <svg
        viewBox="0 0 64 64"
        className={className}
        aria-hidden="true"
        focusable="false"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="31" cy="9" r="3.2" />
        <path d="M31 12.2V16" />
        <path d="M13 29C13 21 21 16 31 16s18 5 18 13z" />
        <rect x="11" y="28" width="40" height="5" rx="2.5" />
        <path d="M14 33h34l-2 12c-.5 4-4 7-8 7H24c-4 0-7.500-3-8-7z" />
        <path d="M23 52h16l2 4H21z" />
        <path d="M14 34 3 32a2 2 0 0 0-2 2v1.200a2 2 0 0 0 2 2L14 40" />
        <path d="M47 35c7 0 9.500-5 11-13l4 .8C61 33 55.500 42 46 44" />
        <path d="M60 20c-5-5 5-8-1-14" />
      </svg>
    );
  }

  const gold = `lg${id}`;
  const dark = `ld${id}`;
  const INK = "#4a2c0c";
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
      focusable="false"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <defs>
        <linearGradient id={gold} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffeaa6" />
          <stop offset=".45" stopColor="#f6b72a" />
          <stop offset="1" stopColor="#c97a10" />
        </linearGradient>
        <linearGradient id={dark} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8a5a22" />
          <stop offset="1" stopColor="#5a3812" />
        </linearGradient>
      </defs>

      {/* smoke */}
      <path d="M60 20c-5-5 5-8-1-14" fill="none" stroke="#f6c14a" strokeWidth="2.8" />
      <path d="M52 8l1 2.600 2.600 1-2.600 1-1 2.600-1-2.600-2.600-1 2.600-1z" fill="#ffcf4d" stroke={INK} strokeWidth="1" />

      {/* handle */}
      <path d="M14 34 3 32a2 2 0 0 0-2 2v1.200a2 2 0 0 0 2 2L14 40z" fill={`url(#${dark})`} stroke={INK} strokeWidth="2.200" />

      {/* spout */}
      <path d="M47 35c7 0 9.500-5 11-13l4 .8C61 33 55.500 42 46 44z" fill={`url(#${gold})`} stroke={INK} strokeWidth="2.200" />
      <ellipse cx="60" cy="22.400" rx="3.300" ry="1.400" fill="#ffe28a" stroke={INK} strokeWidth="1.800" />

      {/* foot and body */}
      <path d="M23 52h16l2 4H21z" fill={`url(#${dark})`} stroke={INK} strokeWidth="2.200" />
      <path d="M14 33h34l-2 12c-.5 4-4 7-8 7H24c-4 0-7.500-3-8-7z" fill={`url(#${gold})`} stroke={INK} strokeWidth="2.400" />

      {/* lid, rim, finial */}
      <path d="M13 29C13 21 21 16 31 16s18 5 18 13z" fill={`url(#${gold})`} stroke={INK} strokeWidth="2.400" />
      <rect x="11" y="28" width="40" height="5" rx="2.500" fill="#d98f14" stroke={INK} strokeWidth="2.200" />
      <path d="M31 12.200V16" stroke={INK} strokeWidth="2.400" />
      <circle cx="31" cy="9" r="3.400" fill={`url(#${gold})`} stroke={INK} strokeWidth="2.200" />

      {/* highlights */}
      <path d="M18 25c1.500-3 4-5 8-6" fill="none" stroke="#fff" strokeWidth="2" opacity=".6" />
      <path d="M19 38c.5 3 2 5 4 6.500" fill="none" stroke="#fff" strokeWidth="1.800" opacity=".4" />
    </svg>
  );
}

// Lamp + "Kitchen Genie" in the display serif. Use in nav bars.
export default function BrandMark({
  className = "",
  size = "md",
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const icon = size === "lg" ? "h-11 w-11" : size === "sm" ? "h-8 w-8" : "h-9 w-9";
  const text = size === "lg" ? "text-3xl" : size === "sm" ? "text-xl" : "text-2xl";
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LampIcon className={`${icon} shrink-0 drop-shadow-[0_2px_10px_color-mix(in_srgb,var(--gold)_45%,transparent)]`} />
      <span className={`font-display font-semibold leading-none tracking-tight text-ink ${text}`}>
        Kitchen Genie
      </span>
    </span>
  );
}