import PageHeader from "@/components/common/page-header";
import Pagination from "@/components/common/pagination";
import { Button } from "@/components/ui/button";

import TeamWrapper from "@/features/dashboard/team/components/team-wrapper";
import { getPaginatedTeamMembers } from "@/features/dashboard/team/services/actions";

import { Plus } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";

type TeamProps = {
  searchParams: Promise<{
    page?: string;
  }>;
};

export default async function Team({ searchParams }: TeamProps) {
  const params = await searchParams;

  const page = Math.max(
    1,
    parseInt(params.page || "1", 10) || 1,
  );

  const data = await getPaginatedTeamMembers(page);

  if (page > data.currentPage) {
    redirect(
      data.currentPage === 1
        ? "/dashboard/team"
        : `/dashboard/team?page=${data.currentPage}`,
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <PageHeader title="Team" />

        <Button
          type="button"
          className="cursor-pointer py-4.5 font-semibold"
          asChild
        >
          <Link href={"/dashboard/team/new-team-member"}>
            Add New Member
            <Plus className="size-5" />
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mt-6">
        <TeamWrapper members={data.members} />
      </div>

      <Pagination
        baseHref="/dashboard/team"
        currentPage={data.currentPage}
        pageSize={String(data.perPage)}
        totalItemsCount={data.totalCount}
      />
    </div>
  );
}