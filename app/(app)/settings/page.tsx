import { Suspense } from "react";
import ThemeToggle from "@/components/ThemeToggle";
import { createClient } from "@/lib/supabase/server";
import { logout } from "@/app/actions/auth";

async function SettingsBody() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const email = data?.claims?.email;

  return (
    <main className="mx-auto max-w-xl px-4 py-4 md:py-10">
      <h1 className="font-display text-2xl md:text-4xl">Settings</h1>

      <section className="poster mt-4 p-4">
        <p className="text-xs font-bold uppercase tracking-widest text-mute">Signed in as</p>
        <p className="mt-1 break-all font-semibold">{email ?? "Unknown"}</p>
      </section>

      <section className="poster mt-3 flex items-center justify-between gap-3 p-4">
        <p className="font-semibold">Light or dark</p>
        <ThemeToggle />
      </section>

      <form action={logout} className="mt-3">
        <button
          type="submit"
          className="flex min-h-12 w-full items-center justify-center border-2 border-line font-bold transition hover:border-pri"
        >
          Sign out
        </button>
      </form>
    </main>
  );
}

export default function SettingsPage() {
  return (
    <Suspense fallback={<main className="px-4 py-6 text-mute">Loading…</main>}>
      <SettingsBody />
    </Suspense>
  );
}