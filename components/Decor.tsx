export function Waves({ className = "" }: { className?: string }) {
  const d = "M0 40 Q150 0 300 40 T600 40 T900 40 T1200 40 V80 H0 Z";
  return (
    <div aria-hidden="true" className={`overflow-hidden leading-[0] ${className}`}>
      <svg viewBox="0 0 2400 80" preserveAspectRatio="none" className="wave-drift block h-16 w-[200%]">
        <path d={d} fill="var(--sea)" opacity="0.35" />
        <path d={d} transform="translate(1200 0)" fill="var(--sea)" opacity="0.35" />
      </svg>
    </div>
  );
}

export function Compass({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 200"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <circle cx="100" cy="100" r="92" />
      <circle cx="100" cy="100" r="80" strokeDasharray="2 6" />
      <path d="M100 12 L116 100 L100 188 L84 100 Z" />
      <path d="M12 100 L100 84 L188 100 L100 116 Z" />
      <circle cx="100" cy="100" r="6" fill="currentColor" />
    </svg>
  );
}

export function Island({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 64 48" className={className}>
      <path d="M4 40 Q32 30 60 40 Q32 48 4 40Z" fill="var(--gold)" />
      <path d="M32 34 V14" stroke="var(--ink)" strokeWidth="2" />
      <path d="M32 14 Q22 12 18 20 Q26 16 32 18 Q38 16 46 20 Q42 12 32 14Z" fill="var(--ok)" />
    </svg>
  );
}