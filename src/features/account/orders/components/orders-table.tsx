import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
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
import Link from "next/link";
import type { getOrders } from "../services/actions";

type OrdersTableProps = {
  orders: Awaited<ReturnType<typeof getOrders>>["orders"];
};

const OrdersTable = ({ orders }: OrdersTableProps) => {
  if (orders.length === 0) {
    return (
      <div className="rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground">
        No orders found. Your purchases will appear here.
      </div>
    );
  }

  return (
    <Table className="min-w-[850px]">
      <TableHeader>
        <TableRow>
          <TableHead>Order ID</TableHead>
          <TableHead>Items</TableHead>
          <TableHead>Date</TableHead>
          <TableHead>Total</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Payment</TableHead>
          <TableHead>Action</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {orders.map((order) => (
          <TableRow key={order.id}>
            <TableCell className="font-semibold">{order.orderNumber}</TableCell>
            <TableCell>{order.itemCount} item(s)</TableCell>
            <TableCell>{formatAccountDate(order.createdAt)}</TableCell>
            <TableCell>{formatAccountCurrency(order.totalAmount)}</TableCell>
            <TableCell>
              <Badge className={orderStatusVariants[order.status]}>
                {orderStatusLabels[order.status] ?? order.status}
              </Badge>
            </TableCell>
            <TableCell>
              <Badge className={paymentStatusVariants[order.paymentStatus]}>
                {paymentStatusLabels[order.paymentStatus] ?? order.paymentStatus}
              </Badge>
            </TableCell>
            <TableCell>
              <Button asChild variant="outline" size="sm">
                <Link href={`/account/orders/${order.id}`}>View</Link>
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default OrdersTable;
