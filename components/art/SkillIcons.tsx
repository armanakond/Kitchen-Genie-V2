type P = { className?: string };

function Line({ className, children }: P & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

export const PanLine = ({ className }: P) => (
  <Line className={className}>
    <circle cx="9.500" cy="12" r="6.500" />
    <circle cx="9.500" cy="12" r="3.800" opacity=".5" />
    <path d="M16 11.200h5.200a.8.8 0 0 1 0 1.600H16" />
  </Line>
);

export const PotLine = ({ className }: P) => (
  <Line className={className}>
    <path d="M5 10.500h14v6.500a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z" />
    <path d="M3.500 10.500h17M10 8h4M3 13h2M19 13h2" />
    <path d="M9.500 3.500c-1 1 1 2 0 3.200M14.500 3.500c-1 1 1 2 0 3.200" opacity=".6" />
  </Line>
);

export const KnifeLine = ({ className }: P) => (
  <Line className={className}>
    <g transform="rotate(-40 12 12)">
      <path d="M8.500 9h12c-1 3-3.200 5.200-6.800 6.200H8.500z" />
      <path d="M8.500 9v6.200H4a1.200 1.200 0 0 1-1.200-1.200v-3.800A1.200 1.200 0 0 1 4 9z" />
      <path d="M5.200 11v2.200" opacity=".5" />
    </g>
  </Line>
);

export const LockLine = ({ className }: P) => (
  <Line className={className}>
    <rect x="5" y="11" width="14" height="9.500" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    <circle cx="12" cy="15.500" r="1" fill="currentColor" stroke="none" />
  </Line>
);