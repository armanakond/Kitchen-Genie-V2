"use client";

import { useActionState } from "react";
import Link from "next/link";
import type { FormState } from "@/app/actions/auth";

type Props = {
  mode: "login" | "signup";
  action: (state: FormState, formData: FormData) => Promise<FormState>;
};

const field = "mt-1 min-h-12 w-full rounded-md border-2 border-line bg-bg px-3 text-ink";

export default function AuthForm({ mode, action }: Props) {
  const [state, formAction, pending] = useActionState(action, {} as FormState);
  const signup = mode === "signup";

  return (
    <form action={formAction} className="poster p-6">
      <h1 className="font-display text-4xl">{signup ? "Sign up" : "Log in"}</h1>
      <p className="mt-1 text-mute">
        {signup
          ? "Save your progress and your cook journal."
          : "Welcome back. Your journal is waiting."}
      </p>

      <div className="mt-5">
        <label htmlFor="email" className="font-semibold">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className={field}
        />
      </div>

      <div className="mt-4">
        <label htmlFor="password" className="font-semibold">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          minLength={signup ? 8 : undefined}
          autoComplete={signup ? "new-password" : "current-password"}
          className={field}
        />
        {signup && <p className="mt-1 text-sm text-mute">At least 8 characters.</p>}
      </div>

      {state.error && (
        <p role="alert" className="mt-4 rounded-md border-2 border-pri bg-pri/10 p-3 font-semibold">
          {state.error}
        </p>
      )}
      {state.message && (
        <p role="status" className="mt-4 rounded-md border-2 border-ok bg-okbg p-3 font-semibold text-okink">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="mt-5 flex min-h-12 w-full items-center justify-center rounded-md bg-pri px-6 font-bold text-onpri shadow-[0_4px_0_var(--ink)] transition hover:-translate-y-0.5 disabled:opacity-60"
      >
        {pending ? "Please wait…" : signup ? "Create account" : "Log in"}
      </button>

      <p className="mt-4 text-center text-mute">
        {signup ? "Already have an account? " : "New here? "}
        <Link href={signup ? "/login" : "/signup"} className="font-bold text-pri underline">
          {signup ? "Log in" : "Sign up"}
        </Link>
      </p>
      <p className="mt-1 text-center">
        <Link
          href="/cook/black-bean-quesadilla"
          className="inline-flex min-h-11 items-center font-semibold text-pri underline"
        >
          or try a recipe as a guest
        </Link>
      </p>
    </form>
  );
}