import ShopTitle from "@/components/common/shop-title";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, MapPin, Plus } from "lucide-react";
import Link from "next/link";
import React from "react";
import type { getAccountDashboardData } from "../services/actions";

type RecentAddresses = Awaited<ReturnType<typeof getAccountDashboardData>>["addresses"];

type RecentAddressesProps = {
  addresses: RecentAddresses;
};

const RecentAddresses = ({ addresses }: RecentAddressesProps) => {
  return (
    <div className="bg-surface shadow-card rounded-2xl mt-5 px-4 py-8 min-w-0">
      <div className="flex justify-between items-center gap-3">
        <ShopTitle title="Saved Addresses" className="text-md" />
        <Button asChild variant="secondary" size="icon" aria-label="Manage addresses">
          <Link href="/account/addresses">
            <ArrowRight />
          </Link>
        </Button>
      </div>

      {addresses.length === 0 ? (
        <div className="mt-5 rounded-xl border border-dashed p-8 text-center">
          <MapPin className="mx-auto size-6 text-muted-foreground" />
          <p className="mt-3 text-sm text-muted-foreground">
            You haven&apos;t saved a delivery address yet.
          </p>
          <Button asChild variant="outline" size="sm" className="mt-4">
            <Link href="/account/addresses">
              <Plus />
              Add Address
            </Link>
          </Button>
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-1 gap-4">
          {addresses.map((address) => (
            <div key={address.id} className="rounded-xl border p-4 bg-background dark:bg-background/40">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 min-w-0">
                  <MapPin className="size-4 shrink-0 text-muted-foreground" />
                  <span className="font-semibold text-sm truncate">
                    {address.addressLabel || "Saved Address"}
                  </span>
                </div>
                {address.isDefault && <Badge>Default</Badge>}
              </div>
              <p className="mt-3 text-sm text-muted-foreground line-clamp-2">
                {address.province}, {address.city}, {address.street}, {address.buildingNo}
                {address.unit ? `, Unit ${address.unit}` : ""}
              </p>
              <div className="mt-3 flex flex-wrap justify-between gap-2 text-xs text-muted-foreground">
                <span>{address.recipientName}</span>
                <span>{address.phoneNumber}</span>
                <span>Postal code: {address.postalCode}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RecentAddresses;
