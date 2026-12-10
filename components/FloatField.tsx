import type { CSSProperties } from "react";

type Item = {
  glyph: string;
  left: string;
  size: number;
  delay: number;
  dur: number;
  drift: number;
};

export default function FloatField({
  items,
  className = "",
}: {
  items: Item[];
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${className}`}
    >
      {items.map((it, i) => (
        <span
          key={i}
          className="float-item"
          style={
            {
              left: it.left,
              top: "100%",
              fontSize: it.size,
              "--d": `${it.delay}s`,
              "--t": `${it.dur}s`,
              "--x": `${it.drift}px`,
            } as CSSProperties
          }
        >
          {it.glyph}
        </span>
      ))}
    </div>
  );
}