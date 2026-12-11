import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Link from "next/link";
import {
  orderStatusLabels,
  orderStatusVariants,
  paymentStatusLabels,
  paymentStatusVariants,
} from "../lib/order-status";
import type { DashboardOrder } from "../types/types";

type OrdersTableProps = {
  orders: DashboardOrder[];
};

const OrdersTable = ({ orders }: OrdersTableProps) => {
  if (orders.length === 0) {
    return (
      <div className="rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground">
        No orders found.
      </div>
    );
  }

  return (
    <Table className="min-w-[1050px]">
      <TableHeader>
        <TableRow>
          <TableHead>Order Number</TableHead>
          <TableHead>Customer</TableHead>
          <TableHead>Items</TableHead>
          <TableHead>Created At</TableHead>
          <TableHead>Total</TableHead>
          <TableHead>Payment</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {orders.map((order) => {
          const customerName =
            [order.user?.firstName, order.user?.lastName].filter(Boolean).join(" ") ||
            order.customerName ||
            order.recipientName;
          const customerEmail = order.customerEmail || order.user?.email || "—";

          return (
            <TableRow key={order.id}>
              <TableCell className="font-semibold">{order.orderNumber}</TableCell>
              <TableCell className="max-w-[220px]">
                <p className="truncate font-medium">{customerName}</p>
                <p className="truncate text-xs text-muted-foreground">{customerEmail}</p>
              </TableCell>
              <TableCell>{order._count.items}</TableCell>
              <TableCell>{new Date(order.createdAt).toLocaleDateString("en-US")}</TableCell>
              <TableCell className="font-semibold">
                ${order.totalAmount.toLocaleString("en-US")}
              </TableCell>
              <TableCell>
                <Badge className={paymentStatusVariants[order.paymentStatus]}>
                  {paymentStatusLabels[order.paymentStatus]}
                </Badge>
              </TableCell>
              <TableCell>
                <Badge className={orderStatusVariants[order.status]}>
                  {orderStatusLabels[order.status]}
                </Badge>
              </TableCell>
              <TableCell>
                <Button asChild variant="outline" size="sm">
                  <Link href={`/dashboard/orders/${order.id}`}>View Details</Link>
                </Button>
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
};

export default OrdersTable;
