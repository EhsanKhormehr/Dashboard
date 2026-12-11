import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Search } from "lucide-react";
import React from "react";

const MobielNavForm = () => {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" className="cursor-pointer py-8" aria-label="Search products">
          <Search className="size-[25px]" />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="bottom"
        className="rounded-t-3xl mx-4 shadow-card !h-[72vh] bg-surface/90"
      >
        <SheetHeader className="border-b border-black/20">
          <SheetTitle className="font-bold">Search</SheetTitle>
        </SheetHeader>
        <form action="/products" method="GET" className="mx-4">
          <Input
            name="search"
            placeholder="Search products..."
            type="search"
            className="bg-background rounded-2xl py-6"
          />
          <div className="flex justify-center">
            <Button type="submit" className="mt-4 w-[80%] rounded-2xl py-6">
              Search
            </Button>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  );
};

export default MobielNavForm;
