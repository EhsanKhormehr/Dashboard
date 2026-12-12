"use client";

import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ChevronRight, TicketPercent, X } from "lucide-react";
import { useState } from "react";
import type { DiscountPreview } from "../services/actions";

type CheckoutDiscountProps = {
  appliedDiscount: DiscountPreview | null;
  isPending: boolean;
  onApply: (code: string) => void;
  onRemove: () => void;
};

const CheckoutDiscount = ({
  appliedDiscount,
  isPending,
  onApply,
  onRemove,
}: CheckoutDiscountProps) => {
  const [code, setCode] = useState("");

  const handleApply = () => {
    const normalizedCode = code.trim().toUpperCase();
    if (!normalizedCode || isPending) return;
    onApply(normalizedCode);
  };

  return (
    <Collapsible>
      <div className="mt-8 self-start rounded-xl bg-surface shadow-card">
        <CollapsibleTrigger asChild className="cursor-pointer select-none">
          <button type="button" className="flex w-full items-center justify-between p-4 text-left">
            <span className="flex items-center">
              <TicketPercent className="size-5" />
              <span className="ml-2 text-sm font-semibold">Have a discount code?</span>
            </span>
            <ChevronRight className="size-5" />
          </button>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="px-4 pb-6 pt-2">
            {appliedDiscount ? (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge className="bg-emerald-500/10 text-emerald-600">Applied</Badge>
                    <span className="font-mono text-sm font-bold">{appliedDiscount.code}</span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    You saved ${appliedDiscount.discountAmount.toLocaleString("en-US")}
                  </p>
                </div>
                <Button type="button" size="icon" variant="ghost" onClick={onRemove} disabled={isPending} aria-label="Remove discount code">
                  <X className="size-4" />
                </Button>
              </div>
            ) : (
              <div className="flex flex-col gap-2 sm:flex-row">
                <Input
                  value={code}
                  onChange={(event) => setCode(event.target.value.toUpperCase())}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      event.preventDefault();
                      handleApply();
                    }
                  }}
                  placeholder="Enter your discount code..."
                  className="h-[45px]"
                  maxLength={32}
                  disabled={isPending}
                />
                <Button
                  type="button"
                  className="h-[45px] font-semibold"
                  onClick={handleApply}
                  disabled={isPending || !code.trim()}
                >
                  {isPending ? "Applying..." : "Apply Code"}
                </Button>
              </div>
            )}
          </div>
        </CollapsibleContent>
      </div>
    </Collapsible>
  );
};

export default CheckoutDiscount;
