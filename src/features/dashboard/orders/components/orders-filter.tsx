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
  const [searchValue, setSearchValue] = useDebouncedSearchParams();
  const { getParam, updateParam } = useUpdateUrlParams();

  const status = getParam("status") || "DEFAULT";
  const paymentStatus = getParam("paymentStatus") || "DEFAULT";
  const perPage = getParam("perPage") || "12";

  return (
    <div className="my-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <Input
        value={searchValue}
        onChange={(event) => setSearchValue(event.target.value)}
        placeholder="Search order number or customer..."
        className="bg-background rounded-3xl py-4.5 sm:max-w-[320px]"
      />

      <div className="flex flex-wrap items-center gap-2">
        <Select
          value={status}
          onValueChange={(value) => updateParam({ key: "status", value })}
        >
          <SelectTrigger className="bg-background min-w-[145px]">
            <SelectValue placeholder="Order status" />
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
          value={paymentStatus}
          onValueChange={(value) => updateParam({ key: "paymentStatus", value })}
        >
          <SelectTrigger className="bg-background min-w-[145px]">
            <SelectValue placeholder="Payment status" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="DEFAULT">All payments</SelectItem>
              <SelectItem value="PAID">Paid</SelectItem>
              <SelectItem value="UNPAID">Unpaid</SelectItem>
              <SelectItem value="FAILED">Failed</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>

        <Select
          value={perPage}
          onValueChange={(value) =>
            updateParam({ key: "perPage", value, defaultValue: "12" })
          }
        >
          <SelectTrigger className="bg-background w-[90px]">
            <SelectValue placeholder="Per page" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="12">12</SelectItem>
              <SelectItem value="24">24</SelectItem>
              <SelectItem value="48">48</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};

export default OrdersFilter;
