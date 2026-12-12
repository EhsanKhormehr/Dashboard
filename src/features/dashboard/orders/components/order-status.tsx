"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { OrderStatus, PaymentStatus } from "../../../../../generated/prisma/enums";
import { useUpdateOrder } from "../services/useMutation";
import type { DashboardOrderDetails } from "../types/types";

type OrderStatusProps = {
  order: Pick<DashboardOrderDetails, "id" | "status" | "paymentStatus" | "trackingCode">;
};

const OrderStatusForm = ({ order }: OrderStatusProps) => {
  const [status, setStatus] = useState<OrderStatus>(order.status);
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus>(order.paymentStatus);
  const [trackingCode, setTrackingCode] = useState(order.trackingCode ?? "");
  const [note, setNote] = useState("");
  const { mutate: saveOrder, isPending } = useUpdateOrder();

  useEffect(() => {
    setStatus(order.status);
    setPaymentStatus(order.paymentStatus);
    setTrackingCode(order.trackingCode ?? "");
    setNote("");
  }, [order.id, order.status, order.paymentStatus, order.trackingCode]);

  const hasChanges =
    status !== order.status ||
    paymentStatus !== order.paymentStatus ||
    trackingCode !== (order.trackingCode ?? "");

  const submitHandler = () => {
    saveOrder({
      orderId: order.id,
      status,
      paymentStatus,
      trackingCode,
      note: status !== order.status ? note : undefined,
    });
  };

  return (
    <Card className="shadow-card">
      <CardHeader>
        <CardTitle className="text-lg font-bold">Manage Order</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Order Status</label>
          <Select value={status} onValueChange={(value) => setStatus(value as OrderStatus)}>
            <SelectTrigger className="bg-background w-full">
              <SelectValue placeholder="Select order status" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value={OrderStatus.PENDING}>Pending</SelectItem>
                <SelectItem value={OrderStatus.PROCESSING}>Processing</SelectItem>
                <SelectItem value={OrderStatus.SHIPPED}>Shipped</SelectItem>
                <SelectItem value={OrderStatus.DELIVERED}>Delivered</SelectItem>
                <SelectItem value={OrderStatus.CANCELLED}>Cancelled</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Payment Status</label>
          <Select
            value={paymentStatus}
            onValueChange={(value) => setPaymentStatus(value as PaymentStatus)}
          >
            <SelectTrigger className="bg-background w-full">
              <SelectValue placeholder="Select payment status" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value={PaymentStatus.PAID}>Paid</SelectItem>
                <SelectItem value={PaymentStatus.UNPAID}>Unpaid</SelectItem>
                <SelectItem value={PaymentStatus.FAILED}>Failed</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label htmlFor="order-tracking-code" className="text-sm font-medium">
            Tracking Code
          </label>
          <Input
            id="order-tracking-code"
            value={trackingCode}
            onChange={(event) => setTrackingCode(event.target.value)}
            placeholder="Enter shipping tracking code"
            maxLength={100}
          />
        </div>

        {status !== order.status && (
          <div className="space-y-2">
            <label htmlFor="order-status-note" className="text-sm font-medium">
              Status Update Note (optional)
            </label>
            <Textarea
              id="order-status-note"
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="Add a short note about this status change..."
              maxLength={500}
              rows={3}
            />
          </div>
        )}

        <p className="text-xs leading-5 text-muted-foreground">
          Payment status is managed manually for now. No payment gateway is connected.
        </p>

        <Button
          type="button"
          className="w-full cursor-pointer"
          onClick={submitHandler}
          disabled={isPending || !hasChanges}
        >
          {isPending ? "Saving..." : "Save Changes"}
        </Button>
      </CardContent>
    </Card>
  );
};

export default OrderStatusForm;
