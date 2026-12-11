import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import DashboardDealsRow, {
  type DashboardOrderRow,
} from "./dashboard-deals-row";

type DashboardDealsProps = {
  orders: DashboardOrderRow[];
};

export default function DashboardDeals({ orders }: DashboardDealsProps) {
  return (
    <Card className="shadow-card">
      <CardHeader className="py-5">
        <CardTitle className="font-bold text-2xl">Recent Orders</CardTitle>
      </CardHeader>

      <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
        <div className="overflow-x-auto">
          <Table className="min-w-[850px]">
            <TableHeader className="bg-[var(--table-header-bg)]">
              <TableRow className="!border-b-0">
                <TableHead className="font-bold text-sm py-4">
                  Order / Customer
                </TableHead>

                <TableHead className="font-bold text-sm py-4">
                  Location
                </TableHead>

                <TableHead className="font-bold text-sm py-4">
                  Date - Time
                </TableHead>

                <TableHead className="font-bold text-sm py-4">Items</TableHead>

                <TableHead className="font-bold text-sm py-4">Amount</TableHead>

                <TableHead className="font-bold text-sm py-4">Status</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody className="text-dashboard-text font-semibold">
              {orders.length > 0 ? (
                orders.map((order) => (
                  <DashboardDealsRow key={order.id} props={order} />
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="text-center py-8 text-muted-foreground"
                  >
                    No orders found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
