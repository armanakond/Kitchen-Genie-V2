import Link from "next/link";
import AuthForm from "@/components/AuthForm";
import { login } from "@/app/actions/auth";

export default function LoginPage() {
  return (
    <main className="mx-auto flex min-h-svh max-w-md flex-col justify-center px-4 py-10">
      <Link href="/" className="mb-6 inline-flex min-h-11 items-center font-display text-3xl text-pri">
        Kitchen Genie
      </Link>
      <AuthForm mode="login" action={login} />
    </main>
  );
}