import { Suspense } from "react";
import Link from "next/link";
import { listRecipes } from "@/lib/recipes";

const SOON = [
  { name: "Creamy garlic pasta", skill: "Boiling and simmering", minutes: 20 },
  { name: "Crispy fried egg", skill: "Heat control", minutes: 8 },
];

function pounds(pence: number) {
  return `£${(pence / 100).toFixed(2)}`;
}

async function RecipeList() {
  const recipes = await listRecipes();

  return (
    <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
      {recipes.map((r) => (
        <li key={r.id}>
          <Link href={`/cook/${r.id}`} className="poster lift block p-4">
            <p className="text-xs font-bold uppercase tracking-widest text-pri">{r.skill}</p>
            <h2 className="mt-1 font-display text-xl leading-tight">{r.name}</h2>
            <p className="mt-2 text-sm font-semibold text-mute">
              {r.minutes} min · {pounds(r.costPence)} a portion
            </p>
            <span className="mt-3 inline-flex min-h-11 items-center font-bold text-pri">Start →</span>
          </Link>
        </li>
      ))}
      {SOON.map((r) => (
        <li key={r.name}>
          <div className="border-2 border-dashed border-line p-4 text-mute">
            <p className="text-xs font-bold uppercase tracking-widest">{r.skill}</p>
            <h2 className="mt-1 font-display text-xl leading-tight">{r.name}</h2>
            <p className="mt-2 text-sm font-semibold">{r.minutes} min</p>
            <span className="mt-3 inline-block bg-line/60 px-2 py-1 text-sm font-bold">
              Coming soon
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function RecipesPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-4 md:py-6">
      <h1 className="font-display text-2xl md:text-4xl">Pick a recipe</h1>
      <p className="mt-1 text-mute">What do you want to cook?</p>
      <div className="mt-4">
        <Suspense fallback={<p className="text-mute">Loading recipes…</p>}>
          <RecipeList />
        </Suspense>
      </div>
    </main>
  );
}