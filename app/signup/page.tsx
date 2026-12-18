import Link from "next/link";
import AuthForm from "@/components/AuthForm";
import BrandLogo from "@/components/BrandLogo";
import { signup } from "@/app/actions/auth";

export default function SignupPage() {
  return (
    <main className="mx-auto flex min-h-svh max-w-md flex-col justify-center px-4 py-10">
      <Link href="/" aria-label="Kitchen Genie home" className="mx-auto mb-4 inline-flex">
        <BrandLogo priority className="h-36 w-auto" />
      </Link>
      <AuthForm mode="signup" action={signup} />
    </main>
  );
}