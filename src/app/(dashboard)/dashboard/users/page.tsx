import PageHeader from "@/components/common/page-header";
import Pagination from "@/components/common/pagination";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import UsersFilter from "@/features/dashboard/users/components/users-filter";
import UsersStats from "@/features/dashboard/users/components/users-stats";
import UsersTable from "@/features/dashboard/users/components/users-table";
import {
  getAllUsers,
  getUsersStats,
  type GetUsersParams,
} from "@/features/dashboard/users/services/actions";

type DashboardUsersProps = {
  searchParams: Promise<GetUsersParams>;
};

const DashboardUsers = async ({ searchParams }: DashboardUsersProps) => {
  const params = await searchParams;
  const [usersData, stats] = await Promise.all([
    getAllUsers(params),
    getUsersStats(),
  ]);

  return (
    <div>
      <PageHeader title="Users" />

      <div className="mt-6 space-y-6">
        <UsersStats stats={stats} />

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="text-2xl font-bold">All Users</CardTitle>
          </CardHeader>
          <CardContent>
            <UsersFilter />
            <UsersTable users={usersData.users} />
            <Pagination
              baseHref="/dashboard/users"
              currentPage={usersData.page}
              pageSize={String(usersData.perPage)}
              totalItemsCount={usersData.totalCount}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DashboardUsers;
