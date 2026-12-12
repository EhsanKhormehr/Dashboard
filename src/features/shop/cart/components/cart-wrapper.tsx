"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useGetCart } from "../services/useQueries";
import CartItem from "./cart-item";
import { CartItemsLoadingSkeleton } from "@/components/common/loading-skeletons";

const CartWrapper = () => {
  const { data: cart, isLoading, error } = useGetCart();

  return (
    <div className="col-span-12 lg:col-span-8 bg-surface rounded-xl shadow-card">
      <div className="border-b px-4 py-3">
        <h3 className="font-bold">Cart Items</h3>
      </div>

      {isLoading ? (
        <CartItemsLoadingSkeleton />
      ) : error ? (
        <p className="p-6 text-sm text-destructive">Unable to load your cart. Please refresh the page.</p>
      ) : cart === null ? (
        <div className="p-8 text-center">
          <p className="font-semibold">Please sign in to use your cart.</p>
          <Button asChild className="mt-4">
            <Link href="/login?callbackUrl=%2Fcart">Sign In</Link>
          </Button>
        </div>
      ) : cart.items.length === 0 ? (
        <div className="p-8 text-center">
          <p className="font-semibold">Your cart is empty.</p>
          <p className="mt-2 text-sm text-muted-foreground">Add a product to get started.</p>
          <Button asChild className="mt-4">
            <Link href="/products">Browse Products</Link>
          </Button>
        </div>
      ) : (
        <div>
          {cart.items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
};

export default CartWrapper;
