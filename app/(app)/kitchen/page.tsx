import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import KitchenGalley, { type KitchenItem } from "@/components/KitchenGalley";
import { toggleOwned } from "./actions";

async function KitchenData() {
  const supabase = await createClient();

  const { data: items, error } = await supabase
    .from("kitchen_items")
    .select("*")
    .order("sort_order");

  if (error) {
    console.error("kitchen_items query failed:", error.message);
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  let owned: string[] = [];
  if (user) {
    const { data } = await supabase
      .from("user_kitchen")
      .select("item_id")
      .eq("user_id", user.id);
    owned = (data ?? []).map((r) => r.item_id);
  }

  return (
    <KitchenGalley
      items={(items ?? []) as KitchenItem[]}
      initialOwned={owned}
      onToggleOwned={toggleOwned}
    />
  );
}

export default function KitchenPage() {
  return (
    <Suspense
      fallback={
        <p className="mx-auto max-w-2xl px-4 py-10 text-mute">Loading your galley…</p>
      }
    >
      <KitchenData />
    </Suspense>
  );
}