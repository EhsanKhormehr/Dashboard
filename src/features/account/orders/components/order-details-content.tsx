import ShopTitle from "@/components/common/shop-title";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  formatAccountCurrency,
  formatAccountDate,
  orderStatusLabels,
  orderStatusVariants,
  paymentStatusLabels,
  paymentStatusVariants,
} from "@/features/account/shared/lib/order-status";
import type { getOrderById } from "../services/actions";
import OrderStatus from "./order-status";
import { ArrowLeft, MapPin, Package, ReceiptText } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

type OrderDetailsContentProps = {
  order: NonNullable<Awaited<ReturnType<typeof getOrderById>>>;
};

const statusDescriptions: Record<string, string> = {
  PENDING: "Your order has been received and is waiting to be processed.",
  PROCESSING: "Your order is being prepared.",
  SHIPPED: "Your order has been shipped.",
  DELIVERED: "Your order has been delivered.",
  CANCELLED: "This order has been cancelled.",
};

const OrderDetailsContent = ({ order }: OrderDetailsContentProps) => {
  const itemCount = order.items.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="mt-5 w-full rounded-2xl bg-surface px-4 pb-5 shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b py-4">
        <div>
          <ShopTitle title="Order Details" className="text-base sm:text-xl" />
          <span className="text-xs text-muted-foreground">
            Placed on {formatAccountDate(order.createdAt)}
          </span>
          <div className="mt-1 text-sm font-bold text-muted-foreground">
            #{order.orderNumber}
          </div>
        </div>
        <Button asChild variant="secondary" className="cursor-pointer">
          <Link href="/account/orders">
            <ArrowLeft />
            Back to Orders
          </Link>
        </Button>
      </div>

      <div className="mt-5 grid grid-cols-12 gap-5">
        <div className="col-span-12 space-y-5 lg:col-span-8">
          <section className="rounded-2xl bg-background p-4 shadow-soft-card">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Package className="size-5" />
                <h2 className="font-bold">Order Status</h2>
              </div>
              <Badge className={orderStatusVariants[order.status]}>
                {orderStatusLabels[order.status] ?? order.status}
              </Badge>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              {statusDescriptions[order.status] ?? "Your order status is shown above."}
            </p>
            {order.trackingCode && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border p-3">
                <span className="text-xs text-muted-foreground">Tracking code</span>
                <span className="font-mono text-sm font-semibold">{order.trackingCode}</span>
              </div>
            )}
            {order.status === "SHIPPED" && !order.trackingCode && (
              <p className="mt-3 text-xs text-muted-foreground">
                Tracking details are not available yet.
              </p>
            )}
          </section>

          <OrderStatus
            history={order.statusHistory}
            orderUserId={order.userId}
            viewerUserId={order.userId}
          />

          <section className="rounded-2xl bg-background p-4 shadow-soft-card">
            <div className="flex items-center justify-between">
              <ShopTitle isShape={false} title="Ordered Items" className="text-base" />
              <span className="text-xs text-muted-foreground">
                {itemCount} item(s)
              </span>
            </div>
            <div className="mt-5 space-y-4">
              {order.items.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-4 rounded-lg bg-surface p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex size-16 shrink-0 items-center justify-center rounded-md bg-background p-2">
                      <Image
                        src={item.productImage || "/iphone-14.png"}
                        width={56}
                        height={56}
                        alt={item.productName}
                        className="h-14 w-14 object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold">{item.productName}</p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Quantity: {item.quantity}
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 border-t border-border pt-3 text-sm sm:border-t-0 sm:pt-0 sm:text-right">
                    <div>
                      <p className="text-xs text-muted-foreground">Each</p>
                      <p className="mt-1 font-medium">{formatAccountCurrency(item.unitPrice)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Total</p>
                      <p className="mt-1 font-semibold">{formatAccountCurrency(item.totalPrice)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="col-span-12 space-y-5 lg:col-span-4">
          <section className="rounded-2xl bg-background p-4 shadow-soft-card">
            <div className="flex items-center gap-2">
              <ReceiptText className="size-5" />
              <ShopTitle isShape={false} title="Payment Summary" className="text-base" />
            </div>
            <div className="mt-5 space-y-3 border-b pb-3 text-sm">
              <div className="flex justify-between gap-3">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">{formatAccountCurrency(order.subTotal)}</span>
              </div>
              {order.discountAmount > 0 && (
                <div className="flex justify-between gap-3 text-destructive">
                  <span>Discount{order.discountCode ? ` (${order.discountCode})` : ""}</span>
                  <span className="font-medium">-{formatAccountCurrency(order.discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between gap-3">
                <span className="text-muted-foreground">Shipping</span>
                <span className="font-medium">{formatAccountCurrency(order.shippingCost)}</span>
              </div>
            </div>
            <div className="mt-3 flex justify-between gap-3 font-bold">
              <span>Total</span>
              <span>{formatAccountCurrency(order.totalAmount)}</span>
            </div>
            <div className="mt-5 flex justify-between gap-3 text-xs">
              <span className="text-muted-foreground">Payment Method</span>
              <span className="font-medium">
                {order.paymentMethod === "ONLINE" ? "Online Payment" : "Cash on Delivery"}
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between gap-3 text-xs">
              <span className="text-muted-foreground">Payment Status</span>
              <Badge className={paymentStatusVariants[order.paymentStatus]}>
                {paymentStatusLabels[order.paymentStatus] ?? order.paymentStatus}
              </Badge>
            </div>
            {order.transactionId && (
              <div className="mt-3 flex flex-col gap-1 border-t pt-3 text-xs">
                <span className="text-muted-foreground">Transaction ID</span>
                <span className="break-all font-mono">{order.transactionId}</span>
              </div>
            )}
          </section>

          <section className="rounded-2xl bg-background p-4 shadow-soft-card">
            <div className="flex items-center gap-2">
              <MapPin className="size-5" />
              <ShopTitle isShape={false} title="Shipping Address" className="text-base" />
            </div>
            <div className="mt-5 space-y-3 text-sm">
              <div>
                <p className="text-xs text-muted-foreground">Recipient</p>
                <p className="mt-1 font-medium">{order.recipientName}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Phone</p>
                <p className="mt-1">{order.customerPhone || "—"}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Address</p>
                <p className="mt-1 leading-6">
                  {order.province}, {order.city}, {order.street}, {order.buildingNo}
                  {order.unit ? `, Unit ${order.unit}` : ""}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Postal Code</p>
                <p className="mt-1">{order.postalCode}</p>
              </div>
            </div>
          </section>

          <section className="rounded-2xl bg-background p-4 shadow-soft-card">
            <ShopTitle isShape={false} title="Need Help?" className="text-base" />
            <p className="mt-3 text-sm text-muted-foreground">
              If you have a question about this order, contact our support team.
            </p>
            <Button asChild size="sm" className="mt-3">
              <Link href="/account/tickets/new">Open Support Ticket</Link>
            </Button>
          </section>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailsContent;
