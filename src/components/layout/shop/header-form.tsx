import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import React from "react";

const HeaderForm = () => {
  return (
    <form action="/products" method="GET" className="hidden lg:flex relative">
      <Input
        name="search"
        placeholder="Search, something like laptop"
        className="rounded-full bg-surface w-xl xl:w-3xl py-5 pr-12"
      />
      <Button
        type="submit"
        variant="ghost"
        size="icon"
        className="absolute right-1 top-1/2 -translate-y-1/2"
        aria-label="Search products"
      >
        <Search className="size-5" />
      </Button>
    </form>
  );
};

export default HeaderForm;
