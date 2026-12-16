"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export type Zone = "spice_rack" | "drawer" | "hob" | "cupboard";
export type Tier = "essential" | "nice" | "skip";

export type KitchenItem = {
  id: string;
  slug: string;
  zone: Zone;
  name: string;
  emoji: string | null;
  tier: Tier;
  what_for: string;
  swap: string | null;
  price_band: "free" | "under_5" | "5_to_15" | "15_to_30" | "30_plus" | null;
  buy_url: string | null;
  sort_order: number;
};

const ZONES: { id: Zone; label: string; emoji: string; blurb: string }[] = [
  { id: "spice_rack", label: "Spice rack", emoji: "🫙", blurb: "A few jars cover most meals." },
  { id: "drawer", label: "Drawer", emoji: "🥄", blurb: "Tools and cutlery you will reach for daily." },
  { id: "hob", label: "Hob", emoji: "🔥", blurb: "Pans and pots." },
  { id: "cupboard", label: "Cupboard", emoji: "🗄️", blurb: "Bowls and storage." },
];

function toZone(v: string | null): Zone {
  return ZONES.some((z) => z.id === v) ? (v as Zone) : "spice_rack";
}

const TIER_LABEL: Record<Tier, string> = {
  essential: "Essential",
  nice: "Nice to have",
  skip: "Skip for now",
};

const TIER_STYLE: Record<Tier, string> = {
  essential: "border-ok/60 bg-ok/15 text-ok",
  nice: "border-line text-mute",
  skip: "border-line text-mute opacity-70",
};

const PRICE_LABEL: Record<string, string> = {
  free: "Free",
  under_5: "Under £5",
  "5_to_15": "£5–15",
  "15_to_30": "£15–30",
  "30_plus": "£30+",
};

const GLOW_PRI = "shadow-[0_0_30px_-8px_color-mix(in_srgb,var(--pri)_60%,transparent)]";
const GLOW_PRI_SOFT = "shadow-[0_0_22px_-4px_color-mix(in_srgb,var(--pri)_55%,transparent)]";

export default function KitchenGalley({
  items,
  initialOwned = [],
  onToggleOwned,
}: {
  items: KitchenItem[];
  initialOwned?: string[];
  onToggleOwned?: (itemId: string, have: boolean) => void | Promise<void>;
}) {
  const router = useRouter();
  const zoneParam = useSearchParams().get("zone");
  const [zone, setZone] = useState<Zone>(toZone(zoneParam));
  useEffect(() => {
    if (zoneParam) setZone(toZone(zoneParam));
  }, [zoneParam]);
  const [essentialsOnly, setEssentialsOnly] = useState(true);
  const [openId, setOpenId] = useState<string | null>(null);
  const [owned, setOwned] = useState<Set<string>>(new Set(initialOwned));

  const zoneItems = useMemo(
    () =>
      items
        .filter((i) => i.zone === zone && (!essentialsOnly || i.tier === "essential"))
        .sort((a, b) => a.sort_order - b.sort_order),
    [items, zone, essentialsOnly]
  );

  const essentials = items.filter((i) => i.tier === "essential");
  const haveEssentials = essentials.filter((i) => owned.has(i.id)).length;
  const pct = essentials.length ? Math.round((haveEssentials / essentials.length) * 100) : 0;
  const zoneInfo = ZONES.find((z) => z.id === zone)!;

  async function toggle(id: string) {
    const have = !owned.has(id);
    setOwned((prev) => {
      const next = new Set(prev);
      if (have) next.add(id);
      else next.delete(id);
      return next;
    });
    try {
      await onToggleOwned?.(id, have);
    } catch {
      setOwned((prev) => {
        const next = new Set(prev);
        if (have) next.delete(id);
        else next.add(id);
        return next;
      });
    }
  }

  return (
    <section
      aria-labelledby="galley-title"
      className="mx-auto w-full max-w-2xl px-4 pb-16 pt-6 text-ink"
    >
      <Link
        href="/dashboard"
        className="mb-3 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-mute transition hover:text-pri"
      >
        <span aria-hidden>←</span> Back to dashboard
      </Link>

      {/* Hero */}
      <header
        className={`relative overflow-hidden rounded-[20px] border border-pri/40 bg-card p-5 ${GLOW_PRI}`}
      >
        {/* Optional illustration: drop an image at public/kitchen/hero.jpg */}
        <div
          aria-hidden
          className="absolute inset-0 bg-[url('/kitchen/hero.jpg')] bg-cover bg-right opacity-70"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-linear-to-r from-card via-card/85 to-transparent"
        />

        <div className="relative">
          <h1
            id="galley-title"
            className="bg-linear-to-r from-pri to-gold bg-clip-text text-4xl font-bold text-transparent"
          >
            Your Galley
          </h1>
          <p className="mt-1 text-mute">Tap a part of the kitchen. Tick what you already own.</p>

          <div className="mt-4 flex items-center gap-3 rounded-[14px] border border-line/70 bg-bg/60 p-3 backdrop-blur-md">
            <div className="min-w-0 flex-1">
              <p className="mb-2 text-sm text-mute">
                {haveEssentials} of {essentials.length} essentials packed
              </p>
              <div
                role="img"
                aria-label={`${haveEssentials} of ${essentials.length} essentials owned`}
                className="h-3 w-full overflow-hidden rounded-full bg-line/60"
              >
                <span
                  className="block h-full rounded-full bg-linear-to-r from-pri to-gold shadow-[0_0_12px_color-mix(in_srgb,var(--gold)_60%,transparent)] transition-[width] duration-500 motion-reduce:transition-none"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
            <span aria-hidden className="text-3xl">
              📦
            </span>
          </div>
        </div>
      </header>

      {/* Zone tabs */}
      <div role="tablist" aria-label="Kitchen areas" className="mt-5 grid grid-cols-4 gap-2.5">
        {ZONES.map((z) => {
          const on = zone === z.id;
          return (
            <button
              key={z.id}
              role="tab"
              aria-selected={on}
              onClick={() => {
                setZone(z.id);
                setOpenId(null);
                router.replace(`/kitchen?zone=${z.id}`, { scroll: false });
              }}
              className={`lift flex flex-col items-center gap-1.5 rounded-[16px] border-2 px-1 py-4 text-sm backdrop-blur-sm ${on
                  ? `border-pri bg-pri/10 font-semibold ${GLOW_PRI_SOFT}`
                  : "border-line/70 bg-card/70 text-mute"
                }`}
            >
              <span aria-hidden className="text-4xl leading-none">
                {z.emoji}
              </span>
              <span className={on ? "text-ink" : ""}>{z.label}</span>
            </button>
          );
        })}
      </div>

      {/* Item panel */}
      <div
        role="tabpanel"
        className="mt-4 rounded-[18px] border border-line/80 bg-card/70 p-3 backdrop-blur-md"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 px-1 pb-3">
          <p className="text-mute">{zoneInfo.blurb}</p>
          <button
            type="button"
            role="switch"
            aria-checked={essentialsOnly}
            onClick={() => setEssentialsOnly((v) => !v)}
            className="inline-flex items-center gap-2 text-sm"
          >
            <span
              className={`relative h-6 w-11 rounded-full border border-line transition-colors motion-reduce:transition-none ${essentialsOnly ? "bg-ok" : "bg-line/60"
                }`}
            >
              <span
                className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform motion-reduce:transition-none ${essentialsOnly ? "translate-x-5" : ""
                  }`}
              />
            </span>
            Essentials only
          </button>
        </div>

        {zoneItems.length === 0 && (
          <p className="px-1 py-4 text-mute">
            Nothing here yet. Switch off “Essentials only” to see more.
          </p>
        )}

        <ul className="grid max-h-[55vh] gap-2 overflow-y-auto">
          {zoneItems.map((item) => {
            const open = openId === item.id;
            const have = owned.has(item.id);
            return (
              <li
                key={item.id}
                className={`rounded-[12px] border transition-colors motion-reduce:transition-none ${have
                    ? "border-ok/60 bg-okbg text-okink"
                    : open
                      ? "border-gold/60 bg-gold/10"
                      : "border-line/70 bg-bg/40"
                  }`}
              >
                <div className="flex items-center gap-2 pr-3">
                  <button
                    aria-expanded={open}
                    onClick={() => setOpenId(open ? null : item.id)}
                    className="flex min-w-0 flex-1 items-center gap-3 px-3 py-3 text-left"
                  >
                    <span aria-hidden className="text-2xl">
                      {item.emoji}
                    </span>
                    <span className="flex-1 font-semibold">{item.name}</span>
                    <span
                      className={`whitespace-nowrap rounded-[6px] border px-2 py-0.5 text-xs ${TIER_STYLE[item.tier]}`}
                    >
                      {TIER_LABEL[item.tier]}
                    </span>
                  </button>

                  <label className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap text-sm">
                    <input
                      type="checkbox"
                      className="accent-ok"
                      checked={have}
                      onChange={() => toggle(item.id)}
                    />
                    <span className="sr-only">I have {item.name}</span>
                    <span aria-hidden>{have ? "Got it" : "Need it"}</span>
                  </label>
                </div>

                {open && (
                  <div className="grid gap-2 px-4 pb-4 pl-14">
                    <p className="leading-relaxed">{item.what_for}</p>
                    {item.swap && (
                      <p className={have ? "" : "text-mute"}>
                        <strong className={have ? "" : "text-ink"}>
                          No {item.name.toLowerCase()}?
                        </strong>{" "}
                        {item.swap}
                      </p>
                    )}
                    <div className="flex items-center gap-3">
                      {item.price_band && (
                        <span className="rounded-[6px] border border-gold bg-gold/20 px-2 py-0.5 text-xs text-ink">
                          {PRICE_LABEL[item.price_band]}
                        </span>
                      )}
                      {item.buy_url && !have && (
                        <a
                          href={item.buy_url}
                          target="_blank"
                          rel="noopener noreferrer sponsored"
                          className="lift rounded-[8px] bg-pri px-3 py-1.5 text-sm font-semibold text-onpri"
                        >
                          Find one
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        <p className="mt-3 px-1 text-xs text-mute">
          Some “Find one” links are affiliate links. We may earn a small commission at no cost to you.
        </p>
      </div>
    </section>
  );
}