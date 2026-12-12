"use client";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import React, { useMemo, useState } from "react";
import { useCategories } from "../../categories/services/useQueries";
import { useCategoryAttributes, useGetBrands } from "../services/useQueries";
import { Controller, FormProvider, useForm } from "react-hook-form";
import {
  basicInfoDefaultValues,
  buildProductSchema,
  ProductFormValues,
} from "../types/schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Loader2, Plus } from "lucide-react";
import { useCreateNewProduct, useUpdateProduct } from "../services/useMutation";
import ErrorMessage from "@/components/common/error-message";
import ControlledInput from "@/components/common/controlled-input";
import ControlledTextarea from "@/components/common/controlled-textarea";
import TextEditor from "@/components/common/text-editor";
import ImageUploader from "@/components/common/image-uploader";
import MultiplaImageUploader from "@/components/common/multiple-image-uploader";
import { Skeleton } from "@/components/ui/skeleton";

type ProductFormProps = {
  mode: "create" | "edit";
  initialValue?: ProductFormValues;
  productId?: string;
};

export default function ProductForm({
  mode,
  initialValue,
  productId,
}: ProductFormProps) {
  const { data: categories, isLoading: isCategoriesLoading } = useCategories();

  const [selectedCategoryId, setSelectedCategoryId] = useState<string>(
    initialValue?.categoryId ?? "",
  );

  const {
    data: categoryAttributes,
    isLoading: isCategoryAttributesLoading,
  } = useCategoryAttributes(selectedCategoryId);

  const schema = useMemo(
    () => buildProductSchema(categoryAttributes?.attributes ?? []),
    [categoryAttributes?.attributes],
  );

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(schema),
    defaultValues: initialValue ?? basicInfoDefaultValues,
    mode: "onChange",
  });

  const {
    handleSubmit,
    control,
    formState: { errors },
  } = form;

  const { mutate: createProduct, isPending: isCreating } = useCreateNewProduct();
  const { mutate: updateProduct, isPending: isUpdating } = useUpdateProduct();
  const isPending = mode === "create" ? isCreating : isUpdating;
  const { data: brands, isLoading: isBrandsLoading } = useGetBrands();

  const submitProductForm = (data: ProductFormValues) => {
    if (mode === "create") {
      createProduct(data);
    }
    if (mode === "edit") {
      if (!productId) {
        return;
      }
      updateProduct({ id: productId, data });
    }
  };

  return (
    <FormProvider {...form}>
      <form onSubmit={handleSubmit(submitProductForm)}>
        <FieldGroup>
          <FieldSet>
            <FieldLegend className="font-bold">Basic information</FieldLegend>
            <FieldGroup className="grid grid-cols-2">
              <ControlledInput<ProductFormValues>
                name="name"
                type="text"
                placeholder="Name"
                label="Name"
              />
              <ControlledInput<ProductFormValues>
                name="slug"
                type="text"
                placeholder="Slug"
                label="Slug"
              />
              <ControlledInput<ProductFormValues>
                name="price"
                type="text"
                placeholder="Price"
                label="Price"
              />
              <ControlledInput<ProductFormValues>
                name="stock"
                type="text"
                placeholder="Stock"
                label="Stock"
              />
              <Field>
                <FieldLabel>Brand</FieldLabel>
                <Controller
                  control={control}
                  name="brandId"
                  render={({ field }) => (
                    <Select
                      value={field.value}
                      onValueChange={(value) => field.onChange(value)}
                      disabled={isBrandsLoading}
                    >
                      <SelectTrigger>
                        <SelectValue
                          placeholder={isBrandsLoading ? "Loading brands..." : "Select a Brand"}
                        />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          {brands?.map((brand) => (
                            <SelectItem key={brand.id} value={brand.id}>
                              {brand.name}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  )}
                />
                {errors.brandId && <ErrorMessage text={errors.brandId.message} />}
              </Field>
              <div className="col-span-2">
                <ControlledTextarea<ProductFormValues>
                  name="description"
                  label="Description"
                  placeholder="Description"
                />
              </div>
              <div className="col-span-2">
                <ImageUploader<ProductFormValues>
                  id="thumbnail"
                  name="thumbnail"
                  label="Thumbnail"
                  initImage={initialValue?.thumbnail}
                />
                <div className="mt-5">
                  <MultiplaImageUploader<ProductFormValues>
                    name="images"
                    id="images-uploader"
                    label="Product Images"
                    initImages={initialValue?.images}
                  />
                </div>
              </div>
              <div className="col-span-2">
                <FieldLabel className="mb-2">Expert Review</FieldLabel>
                <Controller
                  control={control}
                  name="content"
                  render={({ field }) => (
                    <TextEditor onChange={field.onChange} value={field.value} />
                  )}
                />
                {errors.content && (
                  <ErrorMessage text={errors.content.message} />
                )}
              </div>
            </FieldGroup>
          </FieldSet>
          <FieldSeparator />
          <FieldSet>
            <FieldLegend className="font-bold">Category</FieldLegend>
            <FieldDescription>
              Select a category to show product attributes.
            </FieldDescription>
            <FieldGroup className="grid grid-cols-1 md:grid-cols-2 mt-4">
              <Controller
                name="categoryId"
                control={control}
                render={({ field }) => (
                  <Field>
                    <FieldLabel>Category</FieldLabel>
                    <Select
                      value={field.value}
                      onValueChange={(value) => {
                        field.onChange(value);
                        setSelectedCategoryId(value);
                      }}
                      disabled={isCategoriesLoading}
                    >
                      <SelectTrigger>
                        <SelectValue
                          placeholder={isCategoriesLoading ? "Loading categories..." : "Category"}
                        />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          {categories?.map((category) => (
                            <SelectItem value={category.id} key={category.id}>
                              {category.name}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </Field>
                )}
              />
            </FieldGroup>
          </FieldSet>
          <FieldSeparator />
          <FieldSet>
            <FieldLegend className="font-bold">Attributes</FieldLegend>
            <FieldGroup className="grid grid-cols-1 md:grid-cols-2">
              {isCategoryAttributesLoading ? (
                <div className="col-span-full grid grid-cols-1 gap-4 md:grid-cols-2">
                  {Array.from({ length: 4 }, (_, index) => (
                    <div key={index} className="space-y-2">
                      <Skeleton className="h-4 w-28" />
                      <Skeleton className="h-10 w-full" />
                    </div>
                  ))}
                </div>
              ) : categoryAttributes?.attributes.map((attribute) => {
                return (
                  <Field key={attribute.id}>
                    <FieldLabel>{attribute.name}</FieldLabel>
                    {attribute.type === "TEXT" && (
                      <ControlledInput<ProductFormValues>
                        name={`attributes.${attribute.slug}`}
                        type="text"
                        placeholder={attribute.name}
                      />
                    )}
                    {attribute.type === "SELECT" && (
                      <Controller
                        control={control}
                        name={`attributes.${attribute.slug}`}
                        render={({ field, fieldState }) => (
                          <>
                            <Select
                              value={(field.value as string) ?? ""}
                              onValueChange={(value) => field.onChange(value)}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder={attribute.name} />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectGroup>
                                  {attribute.options.map((option) => {
                                    return (
                                      <SelectItem value={option} key={option}>
                                        {option}
                                      </SelectItem>
                                    );
                                  })}
                                </SelectGroup>
                              </SelectContent>
                            </Select>
                            {fieldState.error && (
                              <ErrorMessage text={fieldState.error.message} />
                            )}
                          </>
                        )}
                      />
                    )}
                    {attribute.type === "BOOLEAN" && (
                      <Controller
                        control={control}
                        name={`attributes.${attribute.slug}`}
                        render={({ field, fieldState }) => (
                          <>
                            <Select
                              value={(field.value as string) ?? ""}
                              onValueChange={field.onChange}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder={attribute.name} />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectGroup>
                                  <SelectItem value="true">True</SelectItem>
                                  <SelectItem value="false">False</SelectItem>
                                </SelectGroup>
                              </SelectContent>
                            </Select>
                            {fieldState.error && (
                              <ErrorMessage text={fieldState.error.message} />
                            )}
                          </>
                        )}
                      />
                    )}
                    {attribute.type === "NUMBER" && (
                      <ControlledInput<ProductFormValues>
                        name={`attributes.${attribute.slug}`}
                        type="text"
                        placeholder={attribute.name}
                      />
                    )}
                  </Field>
                );
              })}
            </FieldGroup>
          </FieldSet>
        </FieldGroup>
        <Button
          type="submit"
          disabled={isPending}
          className="cursor-pointer py-4.5 font-semibold mt-5"
        >
          {isPending ? (
            <Loader2 className="size-5 animate-spin" />
          ) : mode === "create" ? (
            <Plus className="size-5" />
          ) : null}
          {isPending
            ? mode === "create" ? "Creating Product..." : "Updating Product..."
            : mode === "create" ? "Create Product" : "Update Product"}
        </Button>
      </form>
    </FormProvider>
  );
}
