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
import { formatBlogCategoryLabel } from "@/features/shop/blogs/lib/category-utils";
import { useGetBlogCategories } from "../services/useQueries";

const BlogsFilter = () => {
  const [searchValue, setSearchValue] = useDebouncedSearchParams();
  const { getParam, updateParam } = useUpdateUrlParams();
  const { data: blogCategories = [] } = useGetBlogCategories();
  const status = getParam("status");
  const category = getParam("category");
  const perPage = getParam("perPage");

  return (
    <div className="flex flex-col sm:flex-row items-center my-5">
      <form className="w-full">
        <Input
          value={searchValue}
          onChange={(event) => setSearchValue(event.target.value)}
          placeholder="Search blogs..."
          className="bg-background rounded-3xl py-4.5 sm:max-w-[300px]"
        />
      </form>
      <div className="flex items-center sm:mt-0 mt-4">
        <Select
          value={status ?? "DEFAULT"}
          onValueChange={(value) => updateParam({ key: "status", value })}
        >
          <SelectTrigger className="bg-background py-4.5 ml-4">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="DEFAULT">Default</SelectItem>
              <SelectItem value="DRAFT">Draft</SelectItem>
              <SelectItem value="PUBLISHED">Published</SelectItem>
              <SelectItem value="ARCHIVED">Archived</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
        <Select
          value={category ?? "DEFAULT"}
          onValueChange={(value) => updateParam({ key: "category", value })}
        >
          <SelectTrigger className="bg-background py-4.5 ml-4">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="DEFAULT">All Categories</SelectItem>
              {blogCategories.map((item) => (
                <SelectItem value={item} key={item}>
                  {formatBlogCategoryLabel(item)}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
        <Select
          value={perPage ?? "12"}
          onValueChange={(value) =>
            updateParam({ key: "perPage", value, defaultValue: "12" })
          }
        >
          <SelectTrigger className="bg-background py-4.5 ml-4">
            <SelectValue placeholder="Blogs per page" />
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

export default BlogsFilter;
