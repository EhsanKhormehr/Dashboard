import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock3, History } from "lucide-react";

type OrderStatusHistoryEntry = {
  id: string;
  fromStatus: string | null;
  toStatus: string;
  note: string | null;
  createdAt: Date;
  changedByRole: string | null;
  changedBy: {
    id: string;
    userName: string;
    firstName: string | null;
    lastName: string | null;
    role: string;
  } | null;
};

type OrderStatusHistoryProps = {
  history: OrderStatusHistoryEntry[];
  orderUserId?: string | null;
  viewerUserId?: string | null;
};

const statusLabels: Record<string, string> = {
  PENDING: "Pending",
  PROCESSING: "Processing",
  SHIPPED: "Shipped",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
};

const statusVariants: Record<string, string> = {
  PENDING: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  PROCESSING: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  SHIPPED: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
  DELIVERED: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  CANCELLED: "bg-red-500/10 text-red-600 dark:text-red-400",
};

const getActorLabel = (
  entry: OrderStatusHistoryEntry,
  orderUserId?: string | null,
  viewerUserId?: string | null,
) => {
  if (!entry.changedBy) return "System";

  const fullName =
    [entry.changedBy.firstName, entry.changedBy.lastName]
      .filter(Boolean)
      .join(" ") || entry.changedBy.userName;

  if (entry.changedByRole === "ADMIN" || entry.changedBy.role === "ADMIN") {
    return `Admin · ${fullName}`;
  }

  if (viewerUserId && entry.changedBy.id === viewerUserId) {
    return "You";
  }

  if (orderUserId && entry.changedBy.id === orderUserId) {
    return `Customer · ${fullName}`;
  }

  return fullName;
};

const OrderStatusHistory = ({
  history,
  orderUserId,
  viewerUserId,
}: OrderStatusHistoryProps) => {
  return (
    <Card className="shadow-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg font-bold">
          <History className="size-5" />
          Order History
        </CardTitle>
      </CardHeader>
      <CardContent>
        {history.length === 0 ? (
          <div className="flex items-start gap-3 rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
            <Clock3 className="mt-0.5 size-4 shrink-0" />
            <p>
              No status history is available for this order. Updates made from now on
              will appear here.
            </p>
          </div>
        ) : (
          <div className="relative space-y-6 before:absolute before:bottom-2 before:left-[7px] before:top-2 before:w-px before:bg-border">
            {history.map((entry) => (
              <div key={entry.id} className="relative flex gap-4">
                <span className="z-10 mt-1 size-4 shrink-0 rounded-full border-4 border-background bg-primary ring-1 ring-border" />
                <div className="min-w-0 flex-1 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      {entry.fromStatus && (
                        <>
                          <Badge variant="outline">
                            {statusLabels[entry.fromStatus] ?? entry.fromStatus}
                          </Badge>
                          <span className="text-xs text-muted-foreground">→</span>
                        </>
                      )}
                      <Badge className={statusVariants[entry.toStatus] ?? ""}>
                        {statusLabels[entry.toStatus] ?? entry.toStatus}
                      </Badge>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {new Date(entry.createdAt).toLocaleString("en-US", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </span>
                  </div>

                  <p className="text-xs text-muted-foreground">
                    Updated by {getActorLabel(entry, orderUserId, viewerUserId)}
                  </p>

                  {entry.note && (
                    <p className="rounded-md bg-muted/50 px-3 py-2 text-sm leading-6">
                      {entry.note}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default OrderStatusHistory;
