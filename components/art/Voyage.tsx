// A thin gold progress line under the header that fills as you scroll down the page.
// Needs the .voyage rules in globals.css. Browsers without scroll-driven animations hide it.
export default function Voyage() {
  return (
    <div aria-hidden="true" className="voyage pointer-events-none fixed inset-x-0 top-16 z-40">
      <div className="h-[2px] bg-line/40" />
      <div className="voyage-fill absolute inset-x-0 top-0 h-[2px] bg-gold" />
    </div>
  );
}