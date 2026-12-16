import { Suspense } from "react";
import SidebarUser from "@/components/SidebarUser";
import SideNavData from "@/components/SideNavData";
import AppShell from "@/components/AppShell";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppShell
      sideNav={
        <Suspense fallback={null}>
          <SideNavData />
        </Suspense>
      }
      sideUser={
        <Suspense fallback={null}>
          <SidebarUser variant="side" />
        </Suspense>
      }
      barUser={
        <Suspense fallback={null}>
          <SidebarUser variant="bar" />
        </Suspense>
      }
    >
      {children}
    </AppShell>
  );
}