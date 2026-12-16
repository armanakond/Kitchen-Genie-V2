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
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

export const HomeIcon = ({ className }: P) => (
  <Line className={className}>
    <path d="M3.5 11 12 4l8.5 7" />
    <path d="M6 9.5V20h12V9.5" />
    <path d="M10 20v-5.5h4V20" />
  </Line>
);

export const BookIcon = ({ className }: P) => (
  <Line className={className}>
    <path d="M12 6C10 4.6 7 4 4 4v14c3 0 6 .6 8 2 2-1.4 5-2 8-2V4c-3 0-6 .6-8 2z" />
    <path d="M12 6v14" />
  </Line>
);

export const CrateIcon = ({ className }: P) => (
  <Line className={className}>
    <path d="M3 4h18v4H3z" />
    <path d="M4.5 8v12h15V8" />
    <path d="M10 12.5h4" />
  </Line>
);

export const BulbIcon = ({ className }: P) => (
  <Line className={className}>
    <path d="M9.5 18h5M10.5 21h3" />
    <path d="M12 3a6 6 0 0 0-3.8 10.6c.7.7 1.1 1.5 1.1 2.4h5.4c0-.9.4-1.7 1.1-2.4A6 6 0 0 0 12 3z" />
  </Line>
);

export const GearIcon = ({ className }: P) => (
  <Line className={className}>
    <circle cx="12" cy="12" r="3.2" />
    <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" />
  </Line>
);

export const AnchorIcon = ({ className }: P) => (
  <Line className={className}>
    <circle cx="12" cy="5" r="2" />
    <path d="M12 7v14M8 11h8" />
    <path d="M5 14c0 4 3 7 7 7s7-3 7-7M3 14l2-2 2 2M17 14l2-2 2 2" />
  </Line>
);