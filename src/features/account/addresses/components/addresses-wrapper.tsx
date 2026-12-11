"use client";

import React from "react";
import AddressCard from "./address-card";
import { useGetAddresses } from "../services/useQueries";

const AddressesWrapper = () => {
  const { data, isLoading, isError } = useGetAddresses();

  if (isLoading) {
    return (
      <div className="mt-5 rounded-xl border p-8 text-center text-sm text-muted-foreground">
        Loading your saved addresses...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="mt-5 rounded-xl border border-destructive/30 p-8 text-center text-sm text-destructive">
        Could not load your addresses. Please refresh the page and try again.
      </div>
    );
  }

  if (!data?.length) {
    return (
      <div className="mt-5 rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground">
        You haven&apos;t saved any addresses yet. Add an address to make checkout faster.
      </div>
    );
  }

  return (
    <div className="mt-5 grid grid-cols-1 gap-8 lg:grid-cols-2 xl:grid-cols-3">
      {data.map((address) => (
        <AddressCard data={address} key={address.id} />
      ))}
    </div>
  );
};

export default AddressesWrapper;
