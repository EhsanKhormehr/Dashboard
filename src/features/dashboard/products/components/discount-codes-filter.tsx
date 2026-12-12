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

const DiscountCodesFilter = () => {
  const [searchValue, setSearchValue] = useDebouncedSearchParams();
  const { getParam, updateParam } = useUpdateUrlParams();

  const isActive = getParam("isActive") || "DEFAULT";
  const perPage = getParam("perPage") || "12";

  return (
    <div className="my-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <Input
        value={searchValue}
        onChange={(event) => setSearchValue(event.target.value)}
        placeholder="Search discount name or code..."
        className="rounded-3xl bg-background py-4.5 sm:max-w-[320px]"
      />

      <div className="flex flex-wrap items-center gap-2">
        <Select
          value={isActive}
          onValueChange={(value) => updateParam({ key: "isActive", value })}
        >
          <SelectTrigger className="min-w-[145px] bg-background">
            <SelectValue placeholder="Availability" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="DEFAULT">All codes</SelectItem>
              <SelectItem value="true">Enabled</SelectItem>
              <SelectItem value="false">Disabled</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>

        <Select
          value={perPage}
          onValueChange={(value) =>
            updateParam({ key: "perPage", value, defaultValue: "12" })
          }
        >
          <SelectTrigger className="w-[90px] bg-background">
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

export default DiscountCodesFilter;
