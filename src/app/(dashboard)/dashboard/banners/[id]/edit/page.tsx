import { notFound } from "next/navigation";

import PageHeader from "@/components/common/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import BannerForm from "@/features/dashboard/banners/components/banner-form";
import { getBannerById } from "@/features/dashboard/banners/services/actions";
import type { BannerFormValues } from "@/features/dashboard/banners/types/schema";

type EditBannerPageProps = {
  params: Promise<{ id: string }>;
};

const EditBannerPage = async ({ params }: EditBannerPageProps) => {
  const { id } = await params;
  const banner = await getBannerById(id);

  if (!banner) notFound();

  const initialValue: BannerFormValues = {
    title: banner.title,
    imageUrl: banner.imageUrl,
    linkUrl: banner.linkUrl,
    type: banner.type,
    sortOrder: banner.sortOrder,
    isActive: banner.isActive,
  };

  return (
    <div>
      <PageHeader title="Edit Banner" />
      <Card className="mt-6 shadow-card">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Edit Banner</CardTitle>
        </CardHeader>
        <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
          <BannerForm mode="edit" id={banner.id} initialValue={initialValue} />
        </CardContent>
      </Card>
    </div>
  );
};

export default EditBannerPage;
