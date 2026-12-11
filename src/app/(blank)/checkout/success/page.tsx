import { getOrderById } from "@/features/account/orders/services/actions";
import { getCurrentUser } from "@/features/auth/utils/getCurrentUser";
import CheckoutSuccess from "@/features/shop/checkout/components/checkout-success";
import { notFound, redirect } from "next/navigation";

 type OrderConfirmationProps = {
  searchParams: Promise<{ orderId?: string }>;
};

const OrderConfirmation = async ({ searchParams }: OrderConfirmationProps) => {
  const currentUser = await getCurrentUser();
  if (!currentUser) redirect("/login");

  const { orderId } = await searchParams;
  if (!orderId) notFound();

  const order = await getOrderById(orderId);
  if (!order) notFound();

  return <CheckoutSuccess orderNumber={order.orderNumber} orderId={order.id} />;
};

export default OrderConfirmation;
