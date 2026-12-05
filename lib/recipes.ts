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