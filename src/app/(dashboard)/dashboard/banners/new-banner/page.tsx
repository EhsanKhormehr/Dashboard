import PageHeader from "@/components/common/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import BannerForm from "@/features/dashboard/banners/components/banner-form";

const NewBannerPage = () => {
  return (
    <div>
      <PageHeader title="New Banner" />
      <Card className="mt-6 shadow-card">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Create Banner</CardTitle>
        </CardHeader>
        <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
          <BannerForm mode="create" />
        </CardContent>
      </Card>
    </div>
  );
};

export default NewBannerPage;
