import { cache } from "react";
import { createClient } from "@/lib/supabase/server";

type Count = { have: number; total: number };

// Essentials owned, split the way the UI shows them: Spices, Tools, Pans & Bowls.
export const getGalleyZones = cache(async () => {
  const supabase = await createClient();

  // user_kitchen has row-level security, so this only returns the signed-in user's rows
  const [{ data: items }, { data: mine }] = await Promise.all([
    supabase.from("kitchen_items").select("id, zone").eq("tier", "essential"),
    supabase.from("user_kitchen").select("item_id"),
  ]);

  const owned = new Set((mine ?? []).map((r) => r.item_id as string));
  const count = (zones: string[]): Count => {
    const ids = (items ?? [])
      .filter((i) => zones.includes(i.zone as string))
      .map((i) => i.id as string);
    return { have: ids.filter((id) => owned.has(id)).length, total: ids.length };
  };

  const spices = count(["spice_rack"]);
  const tools = count(["drawer"]);
  const pans = count(["hob", "cupboard"]);
  return {
    spices,
    tools,
    pans,
    have: spices.have + tools.have + pans.have,
    total: spices.total + tools.total + pans.total,
  };
});

export async function getGalleyProgress() {
  const z = await getGalleyZones();
  return { have: z.have, total: z.total };
}