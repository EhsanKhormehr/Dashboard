import { Suspense, type CSSProperties, type ReactNode } from "react";
import AccountSidebar from "@/components/layout/account/account-sidebar";
import AccountTopbar from "@/components/layout/account/account-topbar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { getCurrentUser } from "@/features/auth/utils/getCurrentUser";
import { redirect } from "next/navigation";
import { AccountShellLoadingSkeleton } from "@/components/common/loading-skeletons";

async function AuthenticatedAccountLayout({
  children,
}: {
  children: ReactNode;
}) {
  const currentUser = await getCurrentUser();
  if (!currentUser) redirect("/login");
  if (currentUser.role === "ADMIN") redirect("/dashboard");

  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "17rem",
          "--sidebar-width-icon": "4rem",
        } as CSSProperties
      }
    >
      <AccountSidebar />
      <div className="min-w-0 min-h-screen flex-1">
        <AccountTopbar />
        <main className="p-2 md:p-4">{children}</main>
      </div>
    </SidebarProvider>
  );
}

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <Suspense fallback={<AccountShellLoadingSkeleton />}>
      <AuthenticatedAccountLayout>{children}</AuthenticatedAccountLayout>
    </Suspense>
  );
};

export default Layout;
