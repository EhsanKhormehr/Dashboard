"use client";

import { Button } from "@/components/ui/button";
import type { CartItemData } from "../services/actions";
import { useRemoveCartItem, useUpdateCartItemQuantity } from "../services/useMutation";
import { Minus, Plus, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

 type CartItemProps = {
  item: CartItemData;
};

const CartItem = ({ item }: CartItemProps) => {
  const { mutate: updateQuantity, isPending: isUpdating } = useUpdateCartItemQuantity();
  const { mutate: removeItem, isPending: isRemoving } = useRemoveCartItem();

  const decreaseQuantity = () => {
    if (item.quantity <= 1) return;
    updateQuantity({ cartItemId: item.id, quantity: item.quantity - 1 });
  };

  const increaseQuantity = () => {
    if (item.quantity >= item.product.stock) return;
    updateQuantity({ cartItemId: item.id, quantity: item.quantity + 1 });
  };

  return (
    <div className="flex flex-col gap-4 border-b p-4 last:border-0 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex min-w-0 items-center">
        <Link
          href={`/products/${item.product.slug}`}
          className="flex size-16 shrink-0 items-center justify-center rounded-xl bg-background p-2"
        >
          <Image
            src={item.product.thumbnail || "/iphone-14.png"}
            width={64}
            height={64}
            alt={item.product.name}
            className="h-full w-full object-contain"
          />
        </Link>

        <div className="ml-4 flex min-w-0 flex-col items-start">
          <Link
            href={`/products/${item.product.slug}`}
            className="line-clamp-2 text-sm font-semibold hover:text-primary"
          >
            {item.product.name}
          </Link>
          <Button
            variant="destructive"
            size="sm"
            className="mt-2 cursor-pointer"
            disabled={isRemoving}
            onClick={() => removeItem(item.id)}
          >
            <Trash2 className="size-3.5" />
            Remove
          </Button>
        </div>
      </div>

      <div className="flex items-center justify-between gap-5 lg:flex-col lg:items-end">
        <span className="text-sm font-bold">
          ${item.totalPrice.toLocaleString("en-US")}
        </span>
        <div className="flex h-9 items-center justify-center gap-2 rounded-full bg-background p-1">
          <Button
            variant="ghost"
            size="icon"
            className="size-7 rounded-full bg-white text-black shadow-sm hover:bg-white hover:text-black"
            disabled={isUpdating || item.quantity <= 1}
            onClick={decreaseQuantity}
            aria-label="Decrease quantity"
          >
            <Minus />
          </Button>
          <span className="min-w-6 text-center text-sm font-semibold">{item.quantity}</span>
          <Button
            size="icon"
            className="size-7 rounded-full"
            disabled={isUpdating || item.quantity >= item.product.stock}
            onClick={increaseQuantity}
            aria-label="Increase quantity"
          >
            <Plus />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
