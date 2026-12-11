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
import {
  formatAccountCurrency,
  formatAccountDate,
  orderStatusLabels,
  orderStatusVariants,
  paymentStatusLabels,
  paymentStatusVariants,
} from "@/features/account/shared/lib/order-status";
import Link from "next/link";
import type { getAccountDashboardData } from "../services/actions";

type RecentOrders = Awaited<ReturnType<typeof getAccountDashboardData>>["recentOrders"];

type RecentOrderTableProps = {
  orders: RecentOrders;
};

const RecentOrderTable = ({ orders }: RecentOrderTableProps) => {
  if (orders.length === 0) {
    return (
      <div className="rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground">
        You haven&apos;t placed any orders yet.
      </div>
    );
  }

  return (
    <Table className="min-w-[700px]">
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
            <TableCell>{order.itemCount} items</TableCell>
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

export default RecentOrderTable;
