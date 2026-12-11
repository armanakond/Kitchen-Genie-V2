import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getRecipe } from "@/lib/recipes";
import CookFlow from "@/components/CookFlow";

async function Loader({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const recipe = await getRecipe(id);
  if (!recipe) notFound();
  return <CookFlow recipe={recipe} />;
}

export default function CookPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<p className="p-4 text-mute">Loading recipe…</p>}>
      <Loader params={params} />
    </Suspense>
  );
}