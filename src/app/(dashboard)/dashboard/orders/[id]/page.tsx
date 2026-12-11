import PageHeader from "@/components/common/page-header";
import { Button } from "@/components/ui/button";
import OrderDetails from "@/features/dashboard/orders/components/order-details";
import { getOrderById } from "@/features/dashboard/orders/services/actions";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

type DashboardOrderDetailsPageProps = {
  params: Promise<{
    id: string;
  }>;
};

const DashboardOrderDetailsPage = async ({
  params,
}: DashboardOrderDetailsPageProps) => {
  const { id } = await params;
  const order = await getOrderById(id);

  if (!order) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <PageHeader title="Order Details" />
        <Button asChild variant="outline">
          <Link href="/dashboard/orders">
            <ArrowLeft />
            Back to Orders
          </Link>
        </Button>
      </div>

      <OrderDetails order={order} />
    </div>
  );
};

export default DashboardOrderDetailsPage;
