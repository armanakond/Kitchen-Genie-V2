import { createClient } from "@/lib/supabase/server";
import { logout } from "@/app/actions/auth";

export default async function UserBadge() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const email = data?.claims?.email;

  return (
    <div className="flex items-center gap-2">
      {email && <span className="hidden text-sm text-mute sm:inline">{email}</span>}
      <form action={logout}>
        <button
          type="submit"
          className="min-h-11 rounded-full border-2 border-line px-4 text-sm font-semibold transition hover:border-pri"
        >
          Sign out
        </button>
      </form>
    </div>
  );
}