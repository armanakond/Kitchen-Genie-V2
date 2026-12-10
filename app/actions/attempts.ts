"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const Attempt = z.object({
  recipeId: z.string().min(1).max(100),
  hints: z.enum(["guided", "solo"]),
  checks: z
    .array(
      z.object({
        check: z.string().max(200),
        passed: z.boolean(),
        tip: z.string().max(400),
      })
    )
    .max(10),
  notes: z.string().max(500).optional(),
});

export type SaveResult = { ok: true } | { ok: false; error: string };

export async function saveAttempt(input: z.input<typeof Attempt>): Promise<SaveResult> {
  const parsed = Attempt.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Something looks wrong with that entry." };

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (!data?.claims) return { ok: false, error: "Log in to save your cooks." };

  const { recipeId, hints, checks, notes } = parsed.data;
  const { error } = await supabase.from("cook_attempts").insert({
    recipe_id: recipeId,
    hints,
    checks,
    notes: notes?.trim() || null,
  });
  if (error) return { ok: false, error: "Could not save that cook. Try again." };

  revalidatePath("/dashboard");
  return { ok: true };
}