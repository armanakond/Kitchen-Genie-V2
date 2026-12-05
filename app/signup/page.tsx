import Link from "next/link";

export default function SignupPage() {
  return (
    <main className="mx-auto max-w-md px-4 py-16 text-center">
      <h1 className="font-display text-4xl">Sign up</h1>
      <p className="mt-2 text-mute">
        Accounts are coming soon. For now you can try a recipe as a guest.
      </p>
      <Link
        href="/cook/black-bean-quesadilla"
        className="mt-6 flex min-h-12 items-center justify-center rounded-md bg-pri px-6 font-bold text-onpri shadow-[0_3px_0_var(--ink)]"
      >
        Try a recipe as a guest
      </Link>
      <Link href="/" className="mt-3 inline-flex min-h-11 items-center font-semibold text-pri">
        ← Back
      </Link>
    </main>
  );
}