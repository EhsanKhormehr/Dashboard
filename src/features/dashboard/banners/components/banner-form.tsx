
"use client";

import { Controller, FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import ControlledInput from "@/components/common/controlled-input";
import ErrorMessage from "@/components/common/error-message";
import ImageUploader from "@/components/common/image-uploader";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

import {
  bannerDefaultValues,
  bannerSchema,
  type BannerFormValues,
} from "../types/schema";
import { useCreateBanner, useUpdateBanner } from "../services/useMutation";

type BannerFormProps = {
  mode: "create" | "edit";
  id?: string;
  initialValue?: BannerFormValues;
};

const BannerForm = ({ mode, id, initialValue }: BannerFormProps) => {
  const form = useForm<BannerFormValues>({
    resolver: zodResolver(bannerSchema),
    defaultValues: initialValue ?? bannerDefaultValues,
  });

  const { handleSubmit, control } = form;

  const { mutate: createBanner, isPending: isCreating } = useCreateBanner();
  const { mutate: updateBanner, isPending: isUpdating } = useUpdateBanner();

  const isPending = isCreating || isUpdating;

  const submitHandler = (data: BannerFormValues) => {
    if (mode === "create") {
      createBanner(data);
      return;
    }

    if (!id) return;

    updateBanner({ id, data });
  };

  return (
    <FormProvider {...form}>
      <form onSubmit={handleSubmit(submitHandler)}>
        <FieldGroup className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <ControlledInput<BannerFormValues>
            name="title"
            label="Banner Title"
            type="text"
            placeholder="Enter a title for this banner"
            disabled={isPending}
          />

          <Field>
            <FieldLabel>Banner Type</FieldLabel>

            <Controller
              control={control}
              name="type"
              render={({ field, fieldState: { error } }) => (
                <>
                  <Select
                    value={field.value}
                    onValueChange={field.onChange}
                    disabled={isPending}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select banner type" />
                    </SelectTrigger>

                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value="HERO">
                          Main Slider
                        </SelectItem>

                        <SelectItem value="PROMO">
                          Promo Banner
                        </SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>

                  {error && <ErrorMessage text={error.message} />}
                </>
              )}
            />
          </Field>

          <div className="md:col-span-2">
            <ImageUploader<BannerFormValues>
              id="banner-image-uploader"
              name="imageUrl"
              label="Banner Image"
              initImage={initialValue?.imageUrl}
            />
          </div>

          <ControlledInput<BannerFormValues>
            name="linkUrl"
            label="Destination Link"
            type="text"
            placeholder="/products"
            disabled={isPending}
          />

          <div>
            <ControlledInput<BannerFormValues>
              name="sortOrder"
              label="Display Order"
              type="number"
              min={0}
              max={9999}
              disabled={isPending}
            />

            <p className="mt-1 text-xs text-muted-foreground">
              On creation, 0 adds the banner after the existing banners of the same type.
            </p>
          </div>

          <Field className="md:col-span-2">
            <div className="flex items-center justify-between rounded-lg border p-4">
              <div className="space-y-1">
                <FieldLabel htmlFor="banner-active">
                  Active Banner
                </FieldLabel>

                <p className="text-xs text-muted-foreground">
                  Only active banners are displayed on the storefront.
                </p>
              </div>

              <Controller
                control={control}
                name="isActive"
                render={({ field }) => (
                  <Switch
                    id="banner-active"
                    checked={field.value}
                    onCheckedChange={field.onChange}
                    disabled={isPending}
                  />
                )}
              />
            </div>
          </Field>
        </FieldGroup>

        <FieldGroup className="mt-6">
          <Field orientation="horizontal">
            <Button
              type="submit"
              disabled={isPending}
              className="cursor-pointer"
            >
              {isPending
                ? "Saving..."
                : mode === "create"
                  ? "Create Banner"
                  : "Update Banner"}
            </Button>
          </Field>
        </FieldGroup>
      </form>
    </FormProvider>
  );
};

export default BannerForm;
