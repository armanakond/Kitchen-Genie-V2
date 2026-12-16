"use server";

import { createClient } from "@/lib/supabase/server";

export async function toggleOwned(itemId: string, have: boolean) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return;

  if (have) {
    await supabase
      .from("user_kitchen")
      .upsert({ user_id: user.id, item_id: itemId });
  } else {
    await supabase
      .from("user_kitchen")
      .delete()
      .eq("user_id", user.id)
      .eq("item_id", itemId);
  }
}