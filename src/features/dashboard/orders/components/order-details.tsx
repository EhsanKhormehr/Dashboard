import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  orderStatusLabels,
  orderStatusVariants,
  paymentStatusLabels,
  paymentStatusVariants,
} from "../lib/order-status";
import type { DashboardOrderDetails } from "../types/types";
import OrderStatusForm from "./order-status";
import OrderStatusHistory from "@/features/shared/orders/components/order-status-history";

type OrderDetailsProps = {
  order: DashboardOrderDetails;
};

const OrderDetails = ({ order }: OrderDetailsProps) => {
  const customerName =
    [order.user?.firstName, order.user?.lastName].filter(Boolean).join(" ") ||
    order.customerName ||
    order.recipientName;
  const customerEmail = order.customerEmail || order.user?.email || "—";
  const customerPhone = order.customerPhone || order.user?.phoneNumber || "—";

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-lg font-bold">{order.orderNumber}</p>
          <p className="text-sm text-muted-foreground">
            Placed on {new Date(order.createdAt).toLocaleString("en-US")}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge className={orderStatusVariants[order.status]}>
            {orderStatusLabels[order.status]}
          </Badge>
          <Badge className={paymentStatusVariants[order.paymentStatus]}>
            {paymentStatusLabels[order.paymentStatus]}
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1.6fr)_minmax(300px,1fr)]">
        <div className="space-y-6">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="text-lg font-bold">Ordered Items</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {order.items.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-3 rounded-lg border p-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <Image
                      src={item.productImage || "/iphone-14.png"}
                      width={64}
                      height={64}
                      alt={item.productName}
                      className="size-16 shrink-0 rounded-lg bg-background object-contain p-2"
                    />
                    <div className="min-w-0">
                      <p className="truncate font-semibold">{item.productName}</p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Quantity: {item.quantity}
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-5 text-sm sm:text-right">
                    <div>
                      <p className="text-muted-foreground">Unit Price</p>
                      <p className="mt-1 font-medium">
                        ${item.unitPrice.toLocaleString("en-US")}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Total</p>
                      <p className="mt-1 font-bold">
                        ${item.totalPrice.toLocaleString("en-US")}
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              {order.items.length === 0 && (
                <p className="py-5 text-center text-sm text-muted-foreground">
                  No items were found for this order.
                </p>
              )}
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="text-lg font-bold">Customer Information</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs text-muted-foreground">Customer Name</p>
                <p className="mt-1 font-medium">{customerName}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Email</p>
                <p className="mt-1 break-all font-medium">{customerEmail}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Phone</p>
                <p className="mt-1 font-medium">{customerPhone}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">User ID</p>
                <p className="mt-1 break-all font-medium">{order.userId || "Guest order"}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="text-lg font-bold">Shipping Address</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs text-muted-foreground">Recipient</p>
                <p className="mt-1 font-medium">{order.recipientName}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Phone</p>
                <p className="mt-1 font-medium">{order.customerPhone || "—"}</p>
              </div>
              <div className="sm:col-span-2">
                <p className="text-xs text-muted-foreground">Address</p>
                <p className="mt-1 leading-6">
                  {order.province}, {order.city}, {order.street}, {order.buildingNo}
                  {order.unit ? `, Unit ${order.unit}` : ""}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Postal Code</p>
                <p className="mt-1 font-medium">{order.postalCode}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <OrderStatusForm order={order} />
          <OrderStatusHistory
            history={order.statusHistory}
            orderUserId={order.userId}
          />

          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="text-lg font-bold">Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between gap-3 text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">${order.subTotal.toLocaleString("en-US")}</span>
              </div>
              {order.discountAmount > 0 && (
                <div className="flex justify-between gap-3 text-sm text-destructive">
                  <span>Discount{order.discountCode ? ` (${order.discountCode})` : ""}</span>
                  <span className="font-medium">-${order.discountAmount.toLocaleString("en-US")}</span>
                </div>
              )}
              <div className="flex justify-between gap-3 text-sm">
                <span className="text-muted-foreground">Shipping</span>
                <span className="font-medium">${order.shippingCost.toLocaleString("en-US")}</span>
              </div>
              <div className="flex justify-between gap-3 border-t pt-3 font-bold">
                <span>Total Amount</span>
                <span>${order.totalAmount.toLocaleString("en-US")}</span>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="text-lg font-bold">Payment Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex justify-between gap-3">
                <span className="text-muted-foreground">Method</span>
                <span className="font-medium">
                  {order.paymentMethod === "ONLINE" ? "Online Payment" : "Cash on Delivery"}
                </span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-muted-foreground">Status</span>
                <span className="font-medium">{paymentStatusLabels[order.paymentStatus]}</span>
              </div>
              <div className="space-y-1">
                <p className="text-muted-foreground">Transaction ID</p>
                <p className="break-all font-medium">{order.transactionId || "—"}</p>
              </div>
              <div className="space-y-1">
                <p className="text-muted-foreground">Tracking Code</p>
                <p className="break-all font-medium">{order.trackingCode || "Not added yet"}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;
