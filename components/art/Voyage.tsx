import { MiniBoat } from "@/components/Decor";

// A thin route under the header. The boat sails across it as you scroll down the page.
// Needs the .voyage rules in globals.css. Browsers without scroll-driven animations hide it.
export default function Voyage() {
  return (
    <div aria-hidden="true" className="voyage pointer-events-none fixed inset-x-0 top-16 z-40">
      <div className="h-[3px] bg-line/40" />
      <div className="voyage-fill absolute inset-x-0 top-0 h-[3px] bg-pri" />
      <div className="voyage-boat absolute -top-6 left-0">
        <MiniBoat className="h-6 w-7" />
      </div>
    </div>
  );
}