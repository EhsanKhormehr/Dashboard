"use client";

import { Button } from "@/components/ui/button";
import { useGetCart } from "@/features/shop/cart/services/useQueries";
import Link from "next/link";

type OrderSummeryProps = {
  isCart: boolean;
  shippingCost?: number;
  discountAmount?: number;
  onPlaceOrder?: () => void;
  isPending?: boolean;
  disabled?: boolean;
};

const OrderSummery = ({
  isCart,
  shippingCost = 10,
  discountAmount = 0,
  onPlaceOrder,
  isPending = false,
  disabled = false,
}: OrderSummeryProps) => {
  const { data: cart } = useGetCart();
  const subTotal = cart?.subTotal ?? 0;
  const finalShippingCost = isCart ? 0 : shippingCost;
  const safeDiscountAmount = Math.min(subTotal, Math.max(0, discountAmount));
  const totalAmount = subTotal - safeDiscountAmount + finalShippingCost;
  const hasItems = Boolean(cart?.items.length);

  return (
    <div className="col-span-12 self-start rounded-xl bg-surface shadow-card lg:col-span-4">
      <div className="border-b px-4 py-3">
        <h3 className="text-center font-bold">Order Summary</h3>
      </div>
      <div className="px-4 py-3">
        <div className="my-2 flex items-center justify-between">
          <span className="text-sm font-semibold">Products Total</span>
          <span className="font-black">${subTotal.toLocaleString("en-US")}</span>
        </div>
        <div className="my-2 flex items-center justify-between text-destructive">
          <span className="text-sm font-semibold">Total Discount</span>
          <span className="font-black">
            {safeDiscountAmount > 0
              ? `-$${safeDiscountAmount.toLocaleString("en-US")}`
              : "$0"}
          </span>
        </div>
        <div className="my-2 flex items-center justify-between text-muted-foreground">
          <span className="text-sm font-semibold">Shipping Fee</span>
          <span className="font-black">
            {isCart ? "Calculated at checkout" : `$${finalShippingCost.toLocaleString("en-US")}`}
          </span>
        </div>
        <div className="my-2 flex items-center justify-between border-t py-3">
          <span className="text-sm font-semibold">Amount Payable</span>
          <span className="font-black">${totalAmount.toLocaleString("en-US")}</span>
        </div>

        {isCart ? (
          hasItems ? (
            <Button asChild className="w-full cursor-pointer rounded-2xl py-6 font-bold">
              <Link href="/checkout">Proceed to Checkout</Link>
            </Button>
          ) : (
            <Button className="w-full rounded-2xl py-6 font-bold" disabled>
              Proceed to Checkout
            </Button>
          )
        ) : (
          <Button
            className="w-full cursor-pointer rounded-2xl py-6 font-bold"
            disabled={disabled || !hasItems || isPending}
            onClick={onPlaceOrder}
          >
            {isPending ? "Placing Order..." : "Place Order"}
          </Button>
        )}
      </div>
    </div>
  );
};

export default OrderSummery;
