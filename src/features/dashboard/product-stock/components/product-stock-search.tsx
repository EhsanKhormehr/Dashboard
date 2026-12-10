"use client";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { useUpdateUrlParams } from "@/hooks/use-update-url-params";
import { useDebouncedSearchParams } from "@/hooks/use-debounced-search-params";

export default function ProductStockSearch() {
  const { getParam, updateParam } = useUpdateUrlParams();

  const [searchValue, setSearchValue] =
    useDebouncedSearchParams();

  const status = getParam("status");
  const sortBy = getParam("sortBy");

  return (
    <div className="flex flex-col sm:flex-row items-center my-5 gap-3">
      <div className="w-full">
        <Input
          type="search"
          value={searchValue}
          onChange={(event) => setSearchValue(event.target.value)}
          placeholder="Search products..."
          aria-label="Search products"
          className="bg-background rounded-3xl py-4.5 sm:max-w-[300px]"
        />
      </div>

      <div className="flex items-center gap-3">
        <Select
          value={status ?? "ALL"}
          onValueChange={(value) =>
            updateParam({
              key: "status",
              value,
              defaultValue: "ALL",
            })
          }
        >
          <SelectTrigger className="bg-background py-4.5">
            <SelectValue placeholder="Stock status" />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="ALL">
              All statuses
            </SelectItem>

            <SelectItem value="HEALTHY">
              In Stock
            </SelectItem>

            <SelectItem value="LOWSTOCK">
              Low Stock
            </SelectItem>

            <SelectItem value="OUTOFSTOCK">
              Out of Stock
            </SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={sortBy ?? "STOCKASC"}
          onValueChange={(value) =>
            updateParam({
              key: "sortBy",
              value,
              defaultValue: "STOCKASC",
            })
          }
        >
          <SelectTrigger className="bg-background py-4.5">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="STOCKASC">
              Stock: Low to High
            </SelectItem>

            <SelectItem value="STOCKDESC">
              Stock: High to Low
            </SelectItem>

            <SelectItem value="NEWEST">
              Newest
            </SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}