"use client";

import MaxWidthWrapper from "@/components/common/max-width-wrapper";
import { Button } from "@/components/ui/button";
import { useGetAddresses } from "@/features/account/addresses/services/useQueries";
import { useGetCart } from "@/features/shop/cart/services/useQueries";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import CheckoutAddresses from "./checkout-addresses";
import CheckoutDelivery from "./checkout-delivery";
import { SHIPPING_COST, type DeliveryMethod } from "../types/constants";
import CheckoutDiscount from "./checkout-discount";
import CheckoutPayment from "./checkout-payment";
import OrderSummery from "@/features/shop/shared/components/order-summery";
import { usePlaceOrder } from "../services/useMutation";

const CheckoutWrapper = () => {
  const router = useRouter();
  const { data: cart, isLoading: isCartLoading } = useGetCart();
  const { data: addresses, isLoading: isAddressesLoading } = useGetAddresses();
  const { mutate: placeOrder, isPending } = usePlaceOrder();

  const [selectedAddressId, setSelectedAddressId] = useState("");
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>("STANDARD");
  const addressList = addresses ?? [];

  useEffect(() => {
    if (addressList.length === 0) return;

    const selectedAddressExists = addressList.some(
      (address) => address.id === selectedAddressId,
    );

    if (!selectedAddressExists) {
      const defaultAddress = addressList.find((address) => address.isDefault);
      setSelectedAddressId((defaultAddress ?? addressList[0]).id);
    }
  }, [addressList, selectedAddressId]);

  const handlePlaceOrder = () => {
    if (!cart?.items.length) {
      toast.error("Your cart is empty.");
      return;
    }

    if (!selectedAddressId) {
      toast.error("Please add and select a delivery address.");
      return;
    }

    placeOrder(
      { addressId: selectedAddressId, deliveryMethod },
      {
        onSuccess: (order) => {
          router.push(`/checkout/success?orderId=${encodeURIComponent(order.id)}`);
        },
      },
    );
  };

  if (isCartLoading || isAddressesLoading) {
    return (
      <MaxWidthWrapper className="my-15">
        <p className="text-center text-sm text-muted-foreground">Loading checkout...</p>
      </MaxWidthWrapper>
    );
  }

  if (!cart?.items.length) {
    return (
      <MaxWidthWrapper className="my-15 rounded-xl bg-surface p-8 text-center shadow-card">
        <h2 className="text-lg font-bold">Your cart is empty.</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Add products to your cart before proceeding to checkout.
        </p>
        <Button asChild className="mt-4">
          <Link href="/products">Browse Products</Link>
        </Button>
      </MaxWidthWrapper>
    );
  }

  return (
    <MaxWidthWrapper className="my-15 grid grid-cols-12 gap-y-8 lg:gap-8">
      <div className="col-span-12 space-y-8 lg:col-span-8">
        <CheckoutAddresses
          addresses={addressList}
          selectedAddressId={selectedAddressId}
          onSelect={setSelectedAddressId}
        />
        <CheckoutDelivery value={deliveryMethod} onChange={setDeliveryMethod} />
        <CheckoutPayment />
      </div>
      <div className="col-span-12 space-y-8 lg:col-span-4">
        <OrderSummery
          isCart={false}
          shippingCost={SHIPPING_COST[deliveryMethod]}
          onPlaceOrder={handlePlaceOrder}
          isPending={isPending}
          disabled={!selectedAddressId || addressList.length === 0}
        />
        <CheckoutDiscount />
      </div>
    </MaxWidthWrapper>
  );
};

export default CheckoutWrapper;
