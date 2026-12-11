"use client";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useDebouncedSearchParams } from "@/hooks/use-debounced-search-params";
import { useUpdateUrlParams } from "@/hooks/use-update-url-params";

const OrdersFilter = () => {
  const { getParam, updateParam } = useUpdateUrlParams();
  const status = getParam("status") ?? "DEFAULT";
  const sort = getParam("sort") ?? "newest";
  const perPage = getParam("perPage") ?? "12";
  const [searchValue, setSearchValue] = useDebouncedSearchParams();

  return (
    <div className="my-5 flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
      <form className="w-full sm:w-auto" onSubmit={(event) => event.preventDefault()}>
        <Input
          value={searchValue}
          onChange={(event) => setSearchValue(event.target.value)}
          placeholder="Search by order number..."
          className="w-full rounded-3xl bg-background py-4.5 sm:max-w-[300px]"
        />
      </form>

      <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
        <Select
          value={status}
          onValueChange={(value) => updateParam({ key: "status", value })}
        >
          <SelectTrigger className="min-w-[130px] bg-background">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="DEFAULT">All statuses</SelectItem>
              <SelectItem value="PENDING">Pending</SelectItem>
              <SelectItem value="PROCESSING">Processing</SelectItem>
              <SelectItem value="SHIPPED">Shipped</SelectItem>
              <SelectItem value="DELIVERED">Delivered</SelectItem>
              <SelectItem value="CANCELLED">Cancelled</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>

        <Select
          value={sort}
          onValueChange={(value) =>
            updateParam({ key: "sort", value, defaultValue: "newest" })
          }
        >
          <SelectTrigger className="min-w-[130px] bg-background">
            <SelectValue placeholder="Sort by date" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="newest">Newest first</SelectItem>
              <SelectItem value="oldest">Oldest first</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>

        <Select
          value={perPage}
          onValueChange={(value) =>
            updateParam({ key: "perPage", value, defaultValue: "12" })
          }
        >
          <SelectTrigger className="min-w-[130px] bg-background">
            <SelectValue placeholder="Orders per page" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="12">12 per page</SelectItem>
              <SelectItem value="24">24 per page</SelectItem>
              <SelectItem value="48">48 per page</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};

export default OrdersFilter;
