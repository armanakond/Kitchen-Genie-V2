"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { skillProgress } from "@/lib/mastery";

const Attempt = z.object({
  recipeId: z.string().min(1).max(100),
  skill: z.string().min(1).max(100),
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

export type SaveResult =
  | { ok: true; cooks: number; mastered: boolean }
  | { ok: false; error: string };

export async function saveAttempt(input: z.input<typeof Attempt>): Promise<SaveResult> {
  const parsed = Attempt.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Something looks wrong with that entry." };

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (!data?.claims) return { ok: false, error: "Log in to save your cooks." };

  const { recipeId, skill, hints, checks, notes } = parsed.data;
  const { error } = await supabase.from("cook_attempts").insert({
    recipe_id: recipeId,
    hints,
    checks,
    notes: notes?.trim() || null,
  });
  if (error) return { ok: false, error: "Could not save that cook. Try again." };

  const { data: rows } = await supabase
    .from("cook_attempts")
    .select("hints, created_at, recipes!inner(skill)")
    .eq("recipes.skill", skill);

  const progress = skillProgress(
    (rows ?? []).map((r) => ({
      hints: r.hints as "guided" | "solo",
      created_at: r.created_at as string,
    }))
  );

  revalidatePath("/dashboard");
  return { ok: true, cooks: Math.max(progress.cooks, 1), mastered: progress.mastered };
}