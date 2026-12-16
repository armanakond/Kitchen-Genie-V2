type P = { className?: string };

export function Cloud({ className, style }: P & { style?: React.CSSProperties }) {
  return (
    <svg
      viewBox="0 0 80 40"
      className={className}
      style={style}
      aria-hidden="true"
      focusable="false"
      fill="currentColor"
    >
      <path d="M18 36a10 10 0 0 1-1-20 14 14 0 0 1 27-3 11 11 0 0 1 13 11 9 9 0 0 1-3 12z" />
    </svg>
  );
}

// dashed treasure-map route behind the header
export function RouteLine({ className }: P) {
  return (
    <svg
      viewBox="0 0 1600 200"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
      focusable="false"
      fill="none"
    >
      <path
        d="M0 150C260 60 460 200 760 110S1200 30 1600 130"
        stroke="currentColor"
        strokeWidth="3"
        strokeDasharray="2 12"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        className="dash-flow"
      />
    </svg>
  );
}

export function XMark({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false" fill="none">
      <path d="M4 4l16 16M20 4 4 20" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}