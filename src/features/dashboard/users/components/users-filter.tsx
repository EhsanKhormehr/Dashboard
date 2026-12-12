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

const UsersFilter = () => {
  const [searchValue, setSearchValue] = useDebouncedSearchParams();
  const { getParam, updateParam } = useUpdateUrlParams();

  const roleParam = getParam("role");
  const statusParam = getParam("status");
  const perPageParam = getParam("perPage");
  const role = roleParam === "USER" || roleParam === "ADMIN" ? roleParam : "DEFAULT";
  const status = statusParam === "ACTIVE" || statusParam === "BANNED" ? statusParam : "DEFAULT";
  const perPage = ["12", "24", "48"].includes(perPageParam ?? "")
    ? perPageParam!
    : "12";

  return (
    <div className="my-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <Input
        type="search"
        value={searchValue}
        onChange={(event) => setSearchValue(event.target.value)}
        placeholder="Search by name, username, email or phone..."
        aria-label="Search users"
        className="rounded-3xl bg-background py-4.5 lg:max-w-[360px]"
      />

      <div className="flex flex-wrap items-center gap-3">
        <Select
          value={role}
          onValueChange={(value) => updateParam({ key: "role", value })}
        >
          <SelectTrigger className="min-w-[140px] bg-background">
            <SelectValue placeholder="Role" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="DEFAULT">All Roles</SelectItem>
              <SelectItem value="USER">User</SelectItem>
              <SelectItem value="ADMIN">Admin</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>

        <Select
          value={status}
          onValueChange={(value) => updateParam({ key: "status", value })}
        >
          <SelectTrigger className="min-w-[140px] bg-background">
            <SelectValue placeholder="Account status" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="DEFAULT">All Statuses</SelectItem>
              <SelectItem value="ACTIVE">Active</SelectItem>
              <SelectItem value="BANNED">Banned</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>

        <Select
          value={perPage}
          onValueChange={(value) =>
            updateParam({ key: "perPage", value, defaultValue: "12" })
          }
        >
          <SelectTrigger className="min-w-[125px] bg-background">
            <SelectValue placeholder="Per page" />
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

export default UsersFilter;
