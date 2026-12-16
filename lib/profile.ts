import { cache } from "react";
import { createClient } from "@/lib/supabase/server";

// Row-level security means this only ever returns the signed-in user's own row.
export const getUsername = cache(async (): Promise<string | null> => {
  const supabase = await createClient();
  const { data } = await supabase.from("profiles").select("username").maybeSingle();
  return data?.username ?? null;
});