"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Edit, Power, PowerOff, Trash } from "lucide-react";
import type { DiscountCode } from "../../../../../generated/prisma/client";
import {
  useDeleteDiscountCode,
  useToggleDiscountCodeActive,
} from "../services/useMutation";
import getDiscountStatus, { DiscountStatus } from "@/lib/getDiscountStatus";
import { Badge } from "@/components/ui/badge";
import ConfirmDialog from "@/components/common/confirm-dialog";

type DiscountCodeTableProps = {
  discountCodes: DiscountCode[];
};

export const discountStatusVariants: Record<DiscountStatus, string> = {
  ACTIVE: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  SCHEDULED: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  EXPIRED: "bg-zinc-500/10 text-zinc-600 dark:text-zinc-400",
  DISABLED: "bg-red-500/10 text-red-600 dark:text-red-400",
  USAGE_LIMIT_REACHED: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
};

export const discountStatusLabels: Record<DiscountStatus, string> = {
  ACTIVE: "Active",
  SCHEDULED: "Scheduled",
  EXPIRED: "Expired",
  DISABLED: "Disabled",
  USAGE_LIMIT_REACHED: "Usage Limit Reached",
};

const DiscountCodeTable = ({ discountCodes }: DiscountCodeTableProps) => {
  const { mutate: toggleActive } = useToggleDiscountCodeActive();
  const { mutate: deleteDiscountCode } = useDeleteDiscountCode();

  return (
    <div className="overflow-x-auto">
      <Table className="min-w-[1100px]">
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Code</TableHead>
            <TableHead>Discount Type</TableHead>
            <TableHead>Value</TableHead>
            <TableHead>Usage Limit</TableHead>
            <TableHead>Used</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Availability</TableHead>
            <TableHead>Start Date</TableHead>
            <TableHead>End Date</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {discountCodes.length > 0 ? (
            discountCodes.map((discount) => {
              const status = getDiscountStatus(discount);

              return (
                <TableRow key={discount.id}>
                  <TableCell className="font-medium">{discount.name}</TableCell>
                  <TableCell className="font-mono">{discount.code}</TableCell>
                  <TableCell>{discount.discountType}</TableCell>
                  <TableCell>
                    {discount.discountType === "FIXED"
                      ? `$${discount.amount?.toLocaleString("en-US") ?? 0}`
                      : `${discount.percentage ?? 0}%`}
                  </TableCell>
                  <TableCell>{discount.usageLimit}</TableCell>
                  <TableCell>{discount.usageCount}</TableCell>
                  <TableCell>
                    <Badge className={discountStatusVariants[status]}>
                      {discountStatusLabels[status]}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge
                      className={
                        discount.isActive
                          ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                          : "bg-red-500/10 text-red-600 dark:text-red-400"
                      }
                    >
                      {discount.isActive ? "Enabled" : "Disabled"}
                    </Badge>
                  </TableCell>
                  <TableCell>{new Date(discount.startDate).toLocaleDateString("en-US")}</TableCell>
                  <TableCell>{new Date(discount.endDate).toLocaleDateString("en-US")}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button asChild size="icon" variant="outline" aria-label="Edit discount code">
                        <Link href={`/dashboard/discount-codes/${discount.id}/edit`}>
                          <Edit />
                        </Link>
                      </Button>
                      <Button
                        size="icon"
                        variant="outline"
                        aria-label={discount.isActive ? "Disable discount code" : "Enable discount code"}
                        onClick={() => toggleActive({ id: discount.id, isActive: !discount.isActive })}
                      >
                        {discount.isActive ? <PowerOff /> : <Power />}
                      </Button>
                      <ConfirmDialog
                        trigger={
                          <Button size="icon" variant="destructive" aria-label="Delete discount code">
                            <Trash />
                          </Button>
                        }
                        cancelText="Cancel"
                        confirmText="Delete"
                        confirmVariant="destructive"
                        cancelVariant="outline"
                        title="Are you sure you want to delete this discount code?"
                        onConfirm={() => deleteDiscountCode(discount.id)}
                      />
                    </div>
                  </TableCell>
                </TableRow>
              );
            })
          ) : (
            <TableRow>
              <TableCell colSpan={11} className="py-10 text-center text-muted-foreground">
                No discount codes found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default DiscountCodeTable;
