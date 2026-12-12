import { Suspense, type ReactNode } from "react";
import AppSidebar from "@/components/layout/app-sidebar";
import AppTopBar from "@/components/layout/app-topbar";
import {
  SidebarProvider,
} from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { getCurrentUser } from "@/features/auth/utils/getCurrentUser";
import { redirect } from "next/navigation";
import { DashboardShellLoadingSkeleton } from "@/components/common/loading-skeletons";

async function AuthenticatedDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const currentUser = await getCurrentUser();
  if (!currentUser) redirect("/login");
  if (currentUser.role !== "ADMIN") redirect("/account");

  return (
    <TooltipProvider>
      <SidebarProvider>
        <AppSidebar />
        <div className="min-w-0 min-h-screen flex-1">
          <AppTopBar />
          <main className="min-w-0 p-3 md:p-5 lg:p-8">{children}</main>
        </div>
      </SidebarProvider>
    </TooltipProvider>
  );
}

export default function Layout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <Suspense fallback={<DashboardShellLoadingSkeleton />}>
      <AuthenticatedDashboardLayout>{children}</AuthenticatedDashboardLayout>
    </Suspense>
  );
}
