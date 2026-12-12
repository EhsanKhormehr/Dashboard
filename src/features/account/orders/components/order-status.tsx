import OrderStatusHistory from "@/features/shared/orders/components/order-status-history";

type OrderStatusProps = {
  history: Parameters<typeof OrderStatusHistory>[0]["history"];
  orderUserId?: string | null;
  viewerUserId?: string | null;
};

const OrderStatus = ({ history, orderUserId, viewerUserId }: OrderStatusProps) => {
  return (
    <OrderStatusHistory
      history={history}
      orderUserId={orderUserId}
      viewerUserId={viewerUserId}
    />
  );
};

export default OrderStatus;
