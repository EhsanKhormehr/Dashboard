"use client";

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldTitle,
} from "@/components/ui/field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Truck } from "lucide-react";
import type { DeliveryMethod } from "../types/constants";

type CheckoutDeliveryProps = {
  value: DeliveryMethod;
  onChange: (value: DeliveryMethod) => void;
};

const CheckoutDelivery = ({ value, onChange }: CheckoutDeliveryProps) => {
  return (
    <div className="mt-8 self-start rounded-xl bg-surface shadow-card">
      <div className="border-b px-4 py-3">
        <div className="flex items-center">
          <Truck className="size-5" />
          <span className="ml-2 font-bold">Delivery Method</span>
        </div>
      </div>
      <div className="p-4">
        <RadioGroup
          value={value}
          onValueChange={(nextValue) => onChange(nextValue as DeliveryMethod)}
          className="grid grid-cols-1 gap-3 sm:grid-cols-2"
        >
          <FieldLabel htmlFor="standard" className="cursor-pointer">
            <Field orientation="horizontal">
              <FieldContent>
                <FieldTitle className="font-bold">Standard Delivery · $10</FieldTitle>
                <FieldDescription>
                  Delivery within 3 to 5 business days at an affordable rate.
                </FieldDescription>
              </FieldContent>
              <RadioGroupItem className="hidden" value="STANDARD" id="standard" />
            </Field>
          </FieldLabel>
          <FieldLabel htmlFor="express" className="cursor-pointer">
            <Field orientation="horizontal">
              <FieldContent>
                <FieldTitle className="font-bold">Express Delivery · $20</FieldTitle>
                <FieldDescription>
                  Fast delivery within 1 to 2 business days.
                </FieldDescription>
              </FieldContent>
              <RadioGroupItem className="hidden" value="EXPRESS" id="express" />
            </Field>
          </FieldLabel>
        </RadioGroup>
      </div>
    </div>
  );
};

export default CheckoutDelivery;
