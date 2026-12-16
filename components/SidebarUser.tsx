import { logout } from "@/app/actions/auth";
import { getUsername } from "@/lib/profile";
import { getPlayer } from "@/lib/gamification";

const LogoutIcon = (
  <svg
    aria-hidden
    viewBox="0 0 24 24"
    className="h-4 w-4"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <path d="m16 17 5-5-5-5" />
    <path d="M21 12H9" />
  </svg>
);

export default async function SidebarUser({ variant }: { variant: "side" | "bar" }) {
  const [username, player] = await Promise.all([getUsername(), getPlayer()]);
  const name = username ?? "chef";
  const initial = name.charAt(0).toUpperCase();

  const avatar = (
    <span
      aria-hidden
      className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-pri/50 bg-pri/15 font-display text-lg text-pri"
    >
      {initial}
    </span>
  );

  const signOut = (
    <form action={logout}>
      <button
        type="submit"
        className="flex min-h-10 w-full items-center justify-center gap-2 rounded-[10px] border border-line bg-bg/40 px-3 text-sm font-semibold transition hover:border-pri hover:text-pri"
      >
        {LogoutIcon}
        Sign Out
      </button>
    </form>
  );

  if (variant === "bar") {
    return (
      <div className="flex items-center gap-2">
        {avatar}
        {signOut}
      </div>
    );
  }

  return (
    <div className="grid gap-3">
      <div className="flex items-center gap-3">
        {avatar}
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold">{name}</p>
          <p className="truncate text-xs text-mute">
            Level {player.level} • {player.title}
          </p>
        </div>
        <span className="flex items-center gap-1 text-xs text-ok">
          <span aria-hidden className="h-2 w-2 rounded-full bg-ok" />
          Online
        </span>
      </div>
      {signOut}
    </div>
  );
}