import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const Row = z.object({
  id: z.string(),
  recipe_id: z.string(),
  hints: z.enum(["guided", "solo"]),
  checks: z.array(z.object({ check: z.string(), passed: z.boolean(), tip: z.string() })),
  notes: z.string().nullable(),
  created_at: z.string(),
  recipes: z.object({ name: z.string(), skill: z.string() }).nullable(),
});

export type Attempt = z.infer<typeof Row>;

export async function getAttempts(): Promise<Attempt[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("cook_attempts")
    .select("id, recipe_id, hints, checks, notes, created_at, recipes(name, skill)")
    .order("created_at", { ascending: false })
    .limit(200);

  if (error) throw new Error(`Could not load your cooks: ${error.message}`);
  return z.array(Row).parse(data);
}