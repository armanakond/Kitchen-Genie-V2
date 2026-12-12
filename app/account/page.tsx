import { Suspense } from "react";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import BottomNav from "@/components/BottomNav";
import { createClient } from "@/lib/supabase/server";
import { logout } from "@/app/actions/auth";

async function AccountBody() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const email = data?.claims?.email;

  return (
    <main className="mx-auto max-w-xl px-4 pb-28 pt-6 md:py-10">
      <Link href="/dashboard" className="hidden min-h-11 items-center font-semibold text-pri md:inline-flex">
        ← Dashboard
      </Link>
      <h1 className="font-display text-3xl md:mt-2 md:text-4xl">Account</h1>

      <section className="poster mt-5 p-5">
        <p className="text-xs font-bold uppercase tracking-widest text-mute">Signed in as</p>
        <p className="mt-1 break-all text-lg font-semibold">{email ?? "Unknown"}</p>
      </section>

      <section className="poster mt-4 flex items-center justify-between gap-3 p-5">
        <div className="min-w-0">
          <p className="font-semibold">Appearance</p>
          <p className="text-sm text-mute">Switch between light and dark.</p>
        </div>
        <ThemeToggle />
      </section>

      <form action={logout} className="mt-4">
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

export default function AccountPage() {
  return (
    <>
      <Suspense fallback={<main className="px-4 py-6 text-mute">Loading…</main>}>
        <AccountBody />
      </Suspense>
      <BottomNav />
    </>
  );
}