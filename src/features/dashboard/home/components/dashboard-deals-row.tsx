import { Badge } from "@/components/ui/badge";
import { TableCell, TableRow } from "@/components/ui/table";

type DashboardOrderStatus =
  | "PENDING"
  | "PROCESSING"
  | "SHIPPED"
  | "DELIVERED"
  | "CANCELLED";

export type DashboardOrderRow = {
  id: string;
  orderNumber: string;
  customerName: string;
  city: string;
  province: string;
  createdAt: Date;
  totalAmount: number;
  status: DashboardOrderStatus;
  items: {
    productName: string;
    quantity: number;
  }[];
};

const statusLabel: Record<DashboardOrderStatus, string> = {
  PENDING: "Pending",
  PROCESSING: "Processing",
  SHIPPED: "Shipped",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
};

const statusClassName: Record<DashboardOrderStatus, string> = {
  PENDING: "bg-amber-400 text-white",
  PROCESSING: "bg-blue-500 text-white",
  SHIPPED: "bg-violet-500 text-white",
  DELIVERED: "bg-[#00B69B] text-white",
  CANCELLED: "bg-rose-500 text-white",
};

export default function DashboardDealsRow({
  props,
}: {
  props: DashboardOrderRow;
}) {
  const itemsCount = props.items.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  const location = [props.city, props.province].filter(Boolean).join(", ");

  const formattedDate = new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(props.createdAt);

  return (
    <TableRow>
      <TableCell className="py-3">
        <div className="flex flex-col">
          <span>{props.orderNumber}</span>
          <span className="text-xs text-muted-foreground">
            {props.customerName}
          </span>
        </div>
      </TableCell>

      <TableCell>{location}</TableCell>

      <TableCell>{formattedDate}</TableCell>

      <TableCell>{itemsCount} items</TableCell>

      <TableCell>${props.totalAmount.toLocaleString("en-US")}</TableCell>

      <TableCell>
        <Badge className={`${statusClassName[props.status]} font-bold`}>
          {statusLabel[props.status]}
        </Badge>
      </TableCell>
    </TableRow>
  );
}
