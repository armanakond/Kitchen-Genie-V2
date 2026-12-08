import Link from "next/link";

export default function AuthError() {
  return (
    <main className="mx-auto flex min-h-svh max-w-md flex-col justify-center px-4 py-10 text-center">
      <div className="poster p-6">
        <h1 className="font-display text-4xl">That link didn’t work</h1>
        <p className="mt-2 text-mute">
          It may have expired or already been used. Try logging in, or sign up again to get a new link.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Link
            href="/login"
            className="flex min-h-12 items-center rounded-md bg-pri px-6 font-bold text-onpri"
          >
            Log in
          </Link>
          <Link
            href="/signup"
            className="flex min-h-12 items-center rounded-md border-2 border-line px-6 font-bold"
          >
            Sign up
          </Link>
        </div>
      </div>
    </main>
  );
}