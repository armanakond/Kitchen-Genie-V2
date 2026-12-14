import { Suspense } from "react";
import UserBadge from "@/components/UserBadge";
import AppShell from "@/components/AppShell";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppShell
      userBadge={
        <Suspense fallback={null}>
          <UserBadge />
        </Suspense>
      }
    >
      {children}
    </AppShell>
  );
}