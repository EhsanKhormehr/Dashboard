"use client";

import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import type { AddressItem } from "@/features/account/addresses/types/types";
import { Edit, MapPin } from "lucide-react";
import Link from "next/link";

type CheckoutAddressesProps = {
  addresses: AddressItem[];
  selectedAddressId: string;
  onSelect: (addressId: string) => void;
};

const CheckoutAddresses = ({
  addresses,
  selectedAddressId,
  onSelect,
}: CheckoutAddressesProps) => {
  return (
    <div className="self-start rounded-xl bg-surface shadow-card">
      <div className="flex items-center justify-between border-b px-4 py-3">
        <div className="flex items-center">
          <MapPin className="size-5" />
          <span className="ml-2 font-bold">Address</span>
        </div>
        <Button asChild size="sm">
          <Link href="/account/addresses" className="flex items-center gap-1">
            <Edit className="size-4" />
            <span className="font-semibold">Edit Address</span>
          </Link>
        </Button>
      </div>

      <div className="p-4">
        {addresses.length === 0 ? (
          <div className="text-sm text-muted-foreground">
            <p>You haven't added a delivery address yet.</p>
            <Button asChild variant="outline" className="mt-3">
              <Link href="/account/addresses">Add an Address</Link>
            </Button>
          </div>
        ) : (
          <RadioGroup
            value={selectedAddressId}
            onValueChange={onSelect}
            className="gap-3"
          >
            {addresses.map((address) => (
              <label
                key={address.id}
                htmlFor={`checkout-address-${address.id}`}
                className={`flex cursor-pointer gap-3 rounded-lg border p-3 transition-colors ${
                  selectedAddressId === address.id
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary/50"
                }`}
              >
                <RadioGroupItem
                  id={`checkout-address-${address.id}`}
                  value={address.id}
                  className="mt-1"
                />
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2 font-bold">
                    {address.addressLabel || "Delivery Address"}
                    {address.isDefault && (
                      <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs text-primary">
                        Default
                      </span>
                    )}
                  </span>
                  <span className="mt-1 block text-sm text-muted-foreground">
                    {address.province}, {address.city}, {address.street}, {address.buildingNo}
                    {address.unit ? `, Unit ${address.unit}` : ""}
                  </span>
                  <span className="mt-1 block text-xs text-muted-foreground">
                    {address.recipientName} · {address.phoneNumber} · {address.postalCode}
                  </span>
                </span>
              </label>
            ))}
          </RadioGroup>
        )}
      </div>
    </div>
  );
};

export default CheckoutAddresses;
