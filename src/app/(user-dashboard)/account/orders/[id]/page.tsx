import { getOrderById } from "@/features/account/orders/services/actions";
import OrderDetailsContent from "@/features/account/orders/components/order-details-content";
import { notFound } from "next/navigation";

 type OrderDetailsProps = {
  params: Promise<{ id: string }>;
};

const OrderDetails = async ({ params }: OrderDetailsProps) => {
  const { id } = await params;
  const order = await getOrderById(id);

  if (!order) notFound();

  return <OrderDetailsContent order={order} />;
};

export default OrderDetails;
