import ShopTitle from "@/components/common/shop-title";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { getOrderById } from "../services/actions";
import { ArrowLeft, MapPin, Package, ReceiptText } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

type OrderDetailsContentProps = {
  order: NonNullable<Awaited<ReturnType<typeof getOrderById>>>;
};

const statusLabel: Record<string, string> = {
  PENDING: "Pending",
  PROCESSING: "Processing",
  SHIPPED: "Shipped",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
};

const statusClassName: Record<string, string> = {
  PENDING: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  PROCESSING: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  SHIPPED: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
  DELIVERED: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  CANCELLED: "bg-red-500/10 text-red-600 dark:text-red-400",
};

const OrderDetailsContent = ({ order }: OrderDetailsContentProps) => {
  return (
    <div className="mt-5 w-full rounded-2xl bg-surface px-4 pb-5 shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b py-4">
        <div>
          <ShopTitle title="Order Details" className="text-base sm:text-xl" />
          <span className="text-xs text-muted-foreground">
            Placed on {new Date(order.createdAt).toLocaleString("en-US")}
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
              <Badge className={statusClassName[order.status]}>
                {statusLabel[order.status] ?? order.status}
              </Badge>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              Your order has been saved successfully. We will update its status as it moves through fulfillment.
            </p>
          </section>

          <section className="rounded-2xl bg-background p-4 shadow-soft-card">
            <div className="flex items-center justify-between">
              <ShopTitle isShape={false} title="Ordered Items" className="text-base" />
              <span className="text-xs text-muted-foreground">
                {order.items.length} item(s)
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
                      <p className="mt-1 font-medium">${item.unitPrice.toLocaleString("en-US")}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Total</p>
                      <p className="mt-1 font-semibold">${item.totalPrice.toLocaleString("en-US")}</p>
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
                <span className="font-medium">${order.subTotal.toLocaleString("en-US")}</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-muted-foreground">Shipping</span>
                <span className="font-medium">${order.shippingCost.toLocaleString("en-US")}</span>
              </div>
            </div>
            <div className="mt-3 flex justify-between gap-3 font-bold">
              <span>Total</span>
              <span>${order.totalAmount.toLocaleString("en-US")}</span>
            </div>
            <div className="mt-5 flex justify-between gap-3 text-xs">
              <span className="text-muted-foreground">Payment Method</span>
              <span className="font-medium">{order.paymentMethod === "ONLINE" ? "Online Payment" : "Cash on Delivery"}</span>
            </div>
            <div className="mt-2 flex justify-between gap-3 text-xs">
              <span className="text-muted-foreground">Payment Status</span>
              <span className="font-semibold text-emerald-600">{order.paymentStatus === "PAID" ? "Paid (Demo)" : order.paymentStatus}</span>
            </div>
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
        </div>
      </div>
    </div>
  );
};

export default OrderDetailsContent;
