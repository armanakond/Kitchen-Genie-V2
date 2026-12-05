import { Suspense } from "react";
import { getRecipe } from "@/lib/recipes";

async function RecipeCheck() {
  const recipe = await getRecipe("black-bean-quesadilla");
  if (!recipe) return <p className="mt-4">Recipe not found.</p>;

  return (
    <div className="poster mt-4 p-4">
      <h2 className="font-display text-2xl">{recipe.name}</h2>
      <p className="text-mute">
        {recipe.skill}, {recipe.minutes} minutes
      </p>
      <ol className="mt-3 list-decimal space-y-1 pl-5">
        {recipe.data.steps.map((s) => (
          <li key={s.id}>{s.title}</li>
        ))}
      </ol>
    </div>
  );
}

export default function RecipesTest() {
  return (
    <main className="mx-auto max-w-2xl p-4">
      <h1 className="font-display text-3xl">Recipes in Supabase</h1>
      <Suspense fallback={<p className="mt-4 text-mute">Loading recipe…</p>}>
        <RecipeCheck />
      </Suspense>
    </main>
  );
}