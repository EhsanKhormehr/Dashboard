import PageHeader from "@/components/common/page-header";
import { Button } from "@/components/ui/button";
import UserDetails from "@/features/dashboard/users/components/user-details";
import { getUserById } from "@/features/dashboard/users/services/actions";
import { requireAdmin } from "@/features/auth/utils/requireAdmin";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

type DashboardUserDetailsPageProps = {
  params: Promise<{ id: string }>;
};

const DashboardUserDetailsPage = async ({
  params,
}: DashboardUserDetailsPageProps) => {
  const { id } = await params;
  const [admin, user] = await Promise.all([
    requireAdmin(),
    getUserById(id),
  ]);

  if (!user) notFound();

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <PageHeader title="User Details" />
        <Button asChild variant="outline">
          <Link href="/dashboard/users">
            <ArrowLeft className="mr-2 size-4" />
            Back to Users
          </Link>
        </Button>
      </div>
      <UserDetails user={user} currentAdminId={admin.id} />
    </div>
  );
};

export default DashboardUserDetailsPage;
