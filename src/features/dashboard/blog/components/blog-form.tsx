"use client";
import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Controller, FormProvider, useForm } from "react-hook-form";
import {
  blogFormDefaultValues,
  BlogFormInput,
  BlogFormValues,
  newBlogSchema,
} from "../types/schema";
import { zodResolver } from "@hookform/resolvers/zod";
import ControlledInput from "@/components/common/controlled-input";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import BlogTextEditor from "./blog-text-editor";
import { Loader2, Plus } from "lucide-react";
import ControlledTextarea from "@/components/common/controlled-textarea";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import ErrorMessage from "@/components/common/error-message";
import { useCreateBlog, useUpdateBlog } from "../services/useMutation";
import Link from "next/link";
import { useGetBlogCategories, useGetBlogTags } from "../services/useQueries";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from "@/components/ui/combobox";
import ImageUploader from "@/components/common/image-uploader";
import { Skeleton } from "@/components/ui/skeleton";



type BlogFormProps = {
  mode: "edit" | "create";
  blogId?: string;
  initialValue?: BlogFormValues;
};

const BlogForm = ({ mode, initialValue, blogId }: BlogFormProps) => {
  const form = useForm<BlogFormInput, unknown, BlogFormValues>({
    defaultValues: initialValue ?? blogFormDefaultValues,
    resolver: zodResolver(newBlogSchema),
  });
  const { handleSubmit, control } = form;
  const { mutate: createBlog, isPending: isCreating } = useCreateBlog();
  const { mutate: updateBlog, isPending: isUpdating } = useUpdateBlog();
  const isPending = mode === "create" ? isCreating : isUpdating;
  const { data: blogTags, isLoading: isBlogTagsLoading } = useGetBlogTags();
  const {
    data: blogCategories = [],
    isLoading: isBlogCategoriesLoading,
  } = useGetBlogCategories();
  const anchor = useComboboxAnchor();

  const normalizeThumbnail = (thumbnail: string) => {
    return `/${thumbnail.replace(/^\/+/, "")}`;
  };

  const newBlogSubmitHandler = (data: BlogFormValues) => {
    if (mode === "create") {
      createBlog({
        title: data.title,
        category: data.category,
        description: data.description,
        content: data.content,
        readingTime: data.readingTime,
        slug: data.slug,
        status: data.status,
        tags: data.tags,
        thumbnail: data.thumbnail,
      });
    }
    if (mode === "edit") {
      if (!blogId) {
        throw new Error("id not found");
      }
      updateBlog({
        id: blogId,
        data: {
          title: data.title,
          category: data.category,
          description: data.description,
          content: data.content,
          readingTime: data.readingTime,
          slug: data.slug,
          status: data.status,
          tags: data.tags,
          thumbnail: data.thumbnail,
        },
      });
    }
  };

  return (
    <FormProvider {...form}>
      <form onSubmit={handleSubmit(newBlogSubmitHandler)}>
        <FieldSet>
          <FieldGroup className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <ControlledInput<BlogFormValues>
              name="title"
              label="Title"
              placeholder="Please enter title"
            />
            <ControlledInput<BlogFormValues>
              name="slug"
              label="Slug"
              placeholder="Please enter slug"
            />
            <div className="sm:col-span-2">
              <ControlledTextarea<BlogFormValues>
                name="description"
                label="Description"
                placeholder="Please enter description"
              />
            </div>
            <ControlledInput<BlogFormValues>
              name="readingTime"
              label="Reading Time"
              placeholder="Please enter reading time"
            />
            <Field>
              <FieldLabel>Tags</FieldLabel>
              <div className="flex w-full items-center gap-3 flex-wrap sm:flex-nowrap">
                {isBlogTagsLoading ? (
                  <Skeleton className="h-10 w-full" />
                ) : (
                  <Controller
                    control={control}
                    name="tags"
                    render={({ field }) => (
                      <Combobox
                        multiple
                        autoHighlight
                        items={blogTags ?? []}
                        onValueChange={(value) => field.onChange(value)}
                        value={field.value ?? []}
                      >
                        <ComboboxChips ref={anchor} className="w-full">
                          <ComboboxValue>
                            {(values) => (
                              <>
                                {values.map((tagId: string) => {
                                  const tag = blogTags?.find(
                                    (item) => item.id === tagId,
                                  );
                                  return (
                                    <ComboboxChip
                                      key={tagId}
                                      className="bg-background font-bold"
                                    >
                                      {tag?.name}
                                    </ComboboxChip>
                                  );
                                })}
                                <ComboboxChipsInput />
                              </>
                            )}
                          </ComboboxValue>
                        </ComboboxChips>
                        <ComboboxContent anchor={anchor}>
                          <ComboboxEmpty>No items found.</ComboboxEmpty>
                          <ComboboxList>
                            {(item) => (
                              <ComboboxItem key={item.id} value={item.id}>
                                {item.name}
                              </ComboboxItem>
                            )}
                          </ComboboxList>
                        </ComboboxContent>
                      </Combobox>
                    )}
                  />
                )}

                <Button type="button" asChild>
                  <Link href={"/dashboard/new-blog-tag"}>
                    <Plus className="size-4 cursor-pointer" />
                  </Link>
                </Button>
              </div>
            </Field>
            <Field>
              <FieldLabel>Category</FieldLabel>
              <Controller
                control={control}
                name="category"
                render={({ field, fieldState: { error } }) => (
                  <>
                    <Input
                      {...field}
                      list="blog-category-options"
                      placeholder={
                        isBlogCategoriesLoading
                          ? "Loading categories..."
                          : "Enter or select a category"
                      }
                      disabled={isBlogCategoriesLoading}
                    />
                    <datalist id="blog-category-options">
                      {blogCategories.map((category) => (
                        <option value={category} key={category} />
                      ))}
                    </datalist>
                    <ErrorMessage text={error?.message} />
                  </>
                )}
              />
            </Field>
            <Field>
              <FieldLabel>Status</FieldLabel>
              <Controller
                control={control}
                name="status"
                render={({ field, fieldState: { error } }) => (
                  <>
                    <Select
                      onValueChange={(value) => field.onChange(value)}
                      value={field.value}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectItem value="DRAFT">Draft</SelectItem>
                          <SelectItem value="PUBLISHED">Published</SelectItem>
                          <SelectItem value="ARCHIVED">Archived</SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                    {error && <ErrorMessage text={error.message} />}
                  </>
                )}
              />
            </Field>
          </FieldGroup>
          <FieldGroup className="mb-6 ">
            <ImageUploader<BlogFormValues>
              initImage={initialValue?.thumbnail}
              name={"thumbnail"}
              id="uploader"
              label="Thumbnail"
            />
          </FieldGroup>
          <FieldGroup>
            <Controller
              control={control}
              name="content"
              render={({ field }) => (
                <BlogTextEditor onChange={field.onChange} value={field.value} />
              )}
            />
          </FieldGroup>
          <FieldGroup>
            <Field orientation={"horizontal"}>
              <Button className="py-4.5" type="submit" disabled={isPending}>
                {isPending ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : mode === "create" ? (
                  <Plus className="size-4" />
                ) : null}
                {isPending
                  ? mode === "create" ? "Creating Blog..." : "Updating Blog..."
                  : mode === "create" ? "Create new Blog" : "Update Blog"}
              </Button>
            </Field>
          </FieldGroup>
        </FieldSet>
      </form>
    </FormProvider>
  );
};

export default BlogForm;
