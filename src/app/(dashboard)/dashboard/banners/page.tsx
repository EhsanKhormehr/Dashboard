import Link from "next/link";
import { Plus } from "lucide-react";

import PageHeader from "@/components/common/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import BannerTable from "@/features/dashboard/banners/components/banner-table";
import { getAllBanners } from "@/features/dashboard/banners/services/actions";

const BannersPage = async () => {
  const banners = await getAllBanners();

  return (
    <div>
      <PageHeader title="Banners" />

      <Card className="mt-6 shadow-card">
        <CardHeader className="flex items-center justify-between gap-2 space-y-0 sm:flex-row">
          <div>
            <CardTitle className="text-2xl font-bold">Homepage Banners</CardTitle>
            <p className="mt-1 text-sm text-muted-foreground">
              Manage the main slider and promotional banners shown in the store.
            </p>
          </div>
          <Button asChild className="cursor-pointer font-semibold">
            <Link href="/dashboard/banners/new-banner">
              New Banner
              <Plus className="size-5" />
            </Link>
          </Button>
        </CardHeader>
        <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
          <BannerTable banners={banners} />
        </CardContent>
      </Card>
    </div>
  );
};

export default BannersPage;
