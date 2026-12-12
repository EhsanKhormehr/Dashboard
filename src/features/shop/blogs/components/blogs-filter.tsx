"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useDebouncedSearchParams } from "@/hooks/use-debounced-search-params";
import { useUpdateUrlParams } from "@/hooks/use-update-url-params";
import { formatBlogCategoryLabel, type BlogCategoryOption } from "../lib/category-utils";
import { LayoutGrid, Search } from "lucide-react";

type BlogsFilterProps = {
  categories: BlogCategoryOption[];
};

const BlogsFilter = ({ categories }: BlogsFilterProps) => {
  const [searchValue, setSearchValue] = useDebouncedSearchParams();
  const { getParams, updateMultipleParam } = useUpdateUrlParams();
  const selectedCategories = getParams("category");

  return (
    <div>
      <div className="relative hidden lg:flex">
        <Input
          placeholder="Search articles..."
          type="text"
          className="h-13 pl-10 border-0 !bg-surface shadow-soft-card"
          value={searchValue}
          onChange={(event) => setSearchValue(event.target.value)}
        />
        <Search className="absolute top-1/2 left-3 -translate-y-1/2 h-full text-muted-foreground" />
      </div>
      <div className="lg:mt-6 bg-surface rounded-lg p-4 shadow-soft-card">
        <div className="flex items-center border-b pb-2">
          <LayoutGrid className="size-5" />
          <span className="ml-2 font-extrabold text-lg">Categories</span>
        </div>
        <ScrollArea className="h-70 py-4">
          <FieldGroup>
            {categories.map((category) => {
              const id = `blog-category-${category.slug}`;
              return (
                <Field
                  orientation="horizontal"
                  key={category.slug}
                  className="flex items-center"
                >
                  <Checkbox
                    id={id}
                    name="category"
                    checked={selectedCategories.includes(category.slug)}
                    onCheckedChange={(checked) =>
                      updateMultipleParam({
                        key: "category",
                        value: category.slug,
                        checked: checked === true,
                      })
                    }
                    className="[&_svg]:hidden cursor-pointer"
                  />
                  <Label htmlFor={id} className="font-bold w-full cursor-pointer">
                    {formatBlogCategoryLabel(category.name)}
                  </Label>
                </Field>
              );
            })}
            {categories.length === 0 && (
              <p className="text-sm text-muted-foreground">No categories available.</p>
            )}
          </FieldGroup>
        </ScrollArea>
      </div>
    </div>
  );
};

export default BlogsFilter;
