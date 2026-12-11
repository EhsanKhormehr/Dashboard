"use client";

import MaxWidthWrapper from "@/components/common/max-width-wrapper";
import { Button } from "@/components/ui/button";
import { CircleCheck } from "lucide-react";
import Link from "next/link";
import { motion } from "motion/react";

 type CheckoutSuccessProps = {
  orderNumber: string;
  orderId: string;
};

const CheckoutSuccess = ({ orderNumber, orderId }: CheckoutSuccessProps) => {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <MaxWidthWrapper>
        <div className="rounded-xl bg-surface px-4 py-15 shadow-card">
          <div className="flex flex-col items-center justify-center">
            <motion.div
              initial={{ scale: 0.2, opacity: 0 }}
              animate={{ scale: 1.2, opacity: 1 }}
              transition={{ duration: 0.3, ease: "backOut" }}
            >
              <CircleCheck className="size-[120px] text-green-400 dark:text-green-600" />
            </motion.div>
            <div className="mt-3">
              <h1 className="text-center text-3xl font-bold">
                Thank you for your order :)
              </h1>
              <p className="mt-3 text-center text-muted-foreground">
                Order ID:
                <span className="font-semibold text-foreground"> #{orderNumber}</span>
              </p>
              <p className="mt-2 text-center text-sm text-muted-foreground">
                Your order has been saved successfully.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap justify-center gap-4">
              <Button asChild>
                <Link href="/">Back to Home</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href={`/account/orders/${orderId}`}>View Order Details</Link>
              </Button>
            </div>
          </div>
        </div>
      </MaxWidthWrapper>
    </div>
  );
};

export default CheckoutSuccess;
