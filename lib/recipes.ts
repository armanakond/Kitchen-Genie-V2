import { createClient } from "@/lib/supabase/server";
import { RecipeRow, type Recipe } from "@/lib/recipe-schema";

export async function getRecipe(id: string): Promise<Recipe | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("recipes")
    .select("id, name, skill, minutes, data")
    .eq("id", id)
    .maybeSingle();

  if (error) throw new Error(`Could not load recipe: ${error.message}`);
  if (!data) return null;

  const parsed = RecipeRow.safeParse(data);
  if (!parsed.success) {
    const problems = parsed.error.issues
      .map((i) => `${i.path.join(".")}: ${i.message}`)
      .join("; ");
    throw new Error(`Recipe "${id}" is invalid. ${problems}`);
  }
  return parsed.data;
}

export type RecipeSummary = {
  id: string;
  name: string;
  skill: string;
  minutes: number;
  costPence: number;
};

export async function listRecipes(): Promise<RecipeSummary[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("recipes")
    .select("id, name, skill, minutes, data")
    .order("created_at", { ascending: true });

  if (error) throw new Error(`Could not load recipes: ${error.message}`);

  const out: RecipeSummary[] = [];
  for (const row of data ?? []) {
    const parsed = RecipeRow.safeParse(row);
    if (!parsed.success) {
      console.error(`Recipe "${row.id}" is invalid and was skipped`, parsed.error.issues);
      continue;
    }
    const r = parsed.data;
    out.push({
      id: r.id,
      name: r.name,
      skill: r.skill,
      minutes: r.minutes,
      costPence: r.data.ingredients.reduce((n, x) => n + x.costPence, 0),
    });
  }
  return out;
}