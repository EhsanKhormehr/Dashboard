"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, FormProvider, useForm } from "react-hook-form";
import { discountCodeDefaultValues, discountCodeSchema } from "../types/schema";
import type { DiscountCodeFormValues } from "../types/schema";
import ControlledInput from "@/components/common/controlled-input";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import ErrorMessage from "@/components/common/error-message";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { endOfDay, format, startOfDay } from "date-fns";
import { Plus } from "lucide-react";
import {
  useCreateDiscountCode,
  useUpdateDiscountCode,
} from "../services/useMutation";

type DiscountCodeFormProps = {
  mode: "create" | "edit";
  initialValue?: DiscountCodeFormValues;
  id?: string;
};

const DiscountCodeForm = ({ initialValue, id, mode }: DiscountCodeFormProps) => {
  const form = useForm({
    resolver: zodResolver(discountCodeSchema),
    defaultValues: initialValue ?? discountCodeDefaultValues,
  });

  const { handleSubmit, control, watch, setValue } = form;
  const discountType = watch("discountType");
  const { mutate: createDiscountCode, isPending: isCreating } = useCreateDiscountCode();
  const { mutate: updateDiscountCode, isPending: isUpdating } = useUpdateDiscountCode();
  const isPending = isCreating || isUpdating;

  const newDiscountCodeHandler = (data: DiscountCodeFormValues) => {
    const values = {
      ...data,
      startDate: data.startDate ? startOfDay(data.startDate) : undefined,
      // The selected end date stays valid through the end of that calendar day.
      endDate: data.endDate ? endOfDay(data.endDate) : undefined,
    };

    if (mode === "create") {
      createDiscountCode(values);
    }

    if (mode === "edit") {
      if (!id) return;
      updateDiscountCode({ id, data: values });
    }
  };

  return (
    <FormProvider {...form}>
      <form onSubmit={handleSubmit(newDiscountCodeHandler)}>
        <FieldGroup className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <ControlledInput<DiscountCodeFormValues>
            name="name"
            label="Name"
            placeholder="Please enter discount name"
            type="text"
            disabled={isPending}
          />
          <ControlledInput<DiscountCodeFormValues>
            name="code"
            label="Code"
            placeholder="e.g. SUMMER20"
            type="text"
            maxLength={32}
            autoCapitalize="characters"
            disabled={isPending}
          />

          <Field>
            <FieldLabel>Discount Type</FieldLabel>
            <Controller
              control={control}
              name="discountType"
              render={({ field, fieldState: { error } }) => (
                <>
                  <Select
                    value={field.value}
                    onValueChange={(value) => {
                      field.onChange(value);
                      if (value === "FIXED") {
                        setValue("percentage", undefined, { shouldValidate: true });
                      } else {
                        setValue("amount", undefined, { shouldValidate: true });
                      }
                    }}
                    disabled={isPending}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Discount Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value="FIXED">Fixed amount</SelectItem>
                        <SelectItem value="PERCENTAGE">Percentage</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                  {error && <ErrorMessage text={error.message} />}
                </>
              )}
            />
          </Field>

          {discountType === "PERCENTAGE" ? (
            <ControlledInput<DiscountCodeFormValues>
              name="percentage"
              label="Percentage (%)"
              placeholder="Enter a value between 1 and 100"
              type="number"
              min={1}
              max={100}
              valueAsNumber
              disabled={isPending}
            />
          ) : (
            <ControlledInput<DiscountCodeFormValues>
              name="amount"
              label="Discount Amount ($)"
              placeholder="Please enter discount amount"
              type="number"
              min={1}
              valueAsNumber
              disabled={isPending}
            />
          )}

          <ControlledInput<DiscountCodeFormValues>
            name="usageLimit"
            label="Maximum Uses"
            placeholder="Enter maximum number of successful uses"
            type="number"
            min={1}
            disabled={isPending}
          />

          <Field>
            <FieldLabel>Start Date</FieldLabel>
            <Controller
              control={control}
              name="startDate"
              render={({ field, fieldState: { error } }) => (
                <>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button type="button" variant="outline" className="w-full justify-start" disabled={isPending}>
                        {field.value ? format(field.value, "PPP") : "Select start date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent align="start">
                      <Calendar
                        mode="single"
                        captionLayout="dropdown"
                        onSelect={field.onChange}
                        selected={field.value}
                      />
                    </PopoverContent>
                  </Popover>
                  {error && <ErrorMessage text={error.message} />}
                </>
              )}
            />
          </Field>

          <Field>
            <FieldLabel>End Date</FieldLabel>
            <Controller
              control={control}
              name="endDate"
              render={({ field, fieldState: { error } }) => (
                <>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button type="button" variant="outline" className="w-full justify-start" disabled={isPending}>
                        {field.value ? format(field.value, "PPP") : "Select end date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent align="start">
                      <Calendar
                        mode="single"
                        captionLayout="dropdown"
                        onSelect={field.onChange}
                        selected={field.value}
                      />
                    </PopoverContent>
                  </Popover>
                  {error && <ErrorMessage text={error.message} />}
                </>
              )}
            />
          </Field>
        </FieldGroup>

        <p className="mt-3 text-xs text-muted-foreground">
          The usage limit counts orders successfully placed with this code. The end date remains valid through the selected day.
        </p>

        <FieldGroup className="mt-6">
          <Field orientation="horizontal">
            <Button type="submit" disabled={isPending} className="cursor-pointer py-4.5">
              {mode === "create" && <Plus />}
              {isPending
                ? "Saving..."
                : mode === "create"
                  ? "Create a Code"
                  : "Update a Code"}
            </Button>
          </Field>
        </FieldGroup>
      </form>
    </FormProvider>
  );
};

export default DiscountCodeForm;
