import z from "zod";
import { CategoryFormValues } from "../../categories/types/schema";

export const basicInfoSchema = z.object({
  name: z.string().min(1, "Name Field is required"),
  slug: z.string().min(1, "Slug Field is required"),
  description: z.string().optional(),
  price: z.coerce
    .number<number>("Please enter a valid number")
    .min(1, "Price Feild is required"),
  stock: z.coerce
    .number<number>("Please enter a valid number")
    .int()
    .min(0, "Stock Feild is required"),
  content: z.string().min(1, "Expert Review Field is required"),
  categoryId: z.string().min(1),
  thumbnail: z.any(),
  images: z.any(),
  brandId: z.string().min(1, "Brand Field is required"),
});

export const basicInfoDefaultValues = {
  name: "",
  slug: "",
  description: "",
  price: 0,
  stock: 0,
  content: "",
  categoryId: "",
  attributes: {},
  thumbnail: "",
  images: "",
  brandId: "",
};

export type BasicInfoFormValues = z.infer<typeof basicInfoSchema>;

export type ProductFormValues = BasicInfoFormValues & {
  attributes: Record<string, unknown>;
};

type CategoryAttribute = {
  name: string;
  slug: string;
  type: "TEXT" | "BOOLEAN" | "NUMBER" | "SELECT";
  required: boolean;
  options?: string[];
};

export const buildAttributesSchema = (attributes: CategoryAttribute[]) => {
  const shape: Record<string, z.ZodTypeAny> = {};

  for (const attr of attributes) {
    let fieldSchema: z.ZodTypeAny;

    switch (attr.type) {
      case "TEXT":
        if (attr.required) {
          fieldSchema = z.preprocess(
            (value) => value ?? "",
            z.string().min(1, `${attr.name} is required`),
          );
        } else {
          fieldSchema = z.preprocess(
            (value) => value ?? "",
            z.string().optional(),
          );
        }

        break;

      case "BOOLEAN":
        if (attr.required) {
          fieldSchema = z
            .enum(["true", "false"], { message: `${attr.name} is required` })
            .transform((value) => value === "true");
        } else {
          fieldSchema = z
            .enum(["true", "false"], { message: `${attr.name} is required` })
            .transform((value) => value === "true")
            .optional();
        }

        break;

      case "NUMBER":
        if (attr.required) {
          fieldSchema = z.preprocess(
            (value) => value ?? "",
            z.coerce.number<number>().min(1, `${attr.name} is required`),
          );
        } else {
          fieldSchema = z.preprocess(
            (value) => value ?? "",
            z.coerce.number<number>().optional(),
          );
        }
        break;
      case "SELECT":
        if (attr.required) {
          fieldSchema = z.preprocess(
            (value) => value ?? "",
            z.string().min(1, `${attr.name} is required`),
          );
        } else {
          fieldSchema = z.preprocess(
            (value) => value ?? "",
            z.string().optional(),
          );
        }
        break;
      default:
        fieldSchema = z.any().optional();
    }
    shape[attr.slug] = fieldSchema;
  }
  return z.object(shape);
};

export const buildProductSchema = (attributes: CategoryAttribute[]) => {
  return basicInfoSchema.extend({
    attributes: buildAttributesSchema(attributes),
  });
};

// Brand
export const newBrandSchema = z.object({
  name: z.string().trim().min(1, "Name field is required!"),
  slug: z.string().trim().min(1, "Slug field is required!"),
  logo: z.string().trim().min(1, "Logo is required"),
});

export type NewBrandFormValues = z.infer<typeof newBrandSchema>;

export const newBrandDefaultValues = {
  name: "",
  slug: "",
  logo: "",
};

// Discount
export const discountCodeSchema = z
  .object({
    name: z.string().trim().min(2, "Please enter at least 2 characters.").max(80),
    code: z
      .string()
      .trim()
      .min(2, "Please enter at least 2 characters.")
      .max(32, "Code cannot be longer than 32 characters.")
      .regex(/^[a-zA-Z0-9_-]+$/, "Use only letters, numbers, hyphens and underscores.")
      .transform((value) => value.toUpperCase()),
    discountType: z.enum(["FIXED", "PERCENTAGE"]),
    percentage: z.coerce.number("Please enter a valid percentage").int().min(1).max(100).optional(),
    amount: z.coerce.number("Please enter a valid amount").int().min(1).max(2147483647).optional(),
    startDate: z.date().optional(),
    endDate: z.date().optional(),
    usageLimit: z.coerce
      .number("Please enter a valid usage limit")
      .int("Usage limit must be a whole number")
      .min(1, "Usage limit must be at least 1")
      .max(2147483647, "Usage limit is too large"),
  })
  .superRefine((data, ctx) => {
    if (data.discountType === "PERCENTAGE") {
      if (data.percentage === undefined) {
        ctx.addIssue({
          code: "custom",
          path: ["percentage"],
          message: "Percentage is required for percentage discount type",
        });
      }
      if (data.amount !== undefined) {
        ctx.addIssue({
          code: "custom",
          path: ["amount"],
          message: "Amount is not allowed for percentage discount type",
        });
      }
    }

    if (data.discountType === "FIXED") {
      if (data.amount === undefined) {
        ctx.addIssue({
          code: "custom",
          path: ["amount"],
          message: "Amount is required for fixed discount type",
        });
      }
      if (data.percentage !== undefined) {
        ctx.addIssue({
          code: "custom",
          path: ["percentage"],
          message: "Percentage is not allowed for fixed discount type",
        });
      }
    }

    if (!data.startDate) {
      ctx.addIssue({
        code: "custom",
        path: ["startDate"],
        message: "Start date is required",
      });
    }

    if (!data.endDate) {
      ctx.addIssue({
        code: "custom",
        path: ["endDate"],
        message: "End date is required",
      });
    }

    if (data.startDate && data.endDate) {
      const startDay = new Date(
        data.startDate.getFullYear(),
        data.startDate.getMonth(),
        data.startDate.getDate(),
      );
      const endDay = new Date(
        data.endDate.getFullYear(),
        data.endDate.getMonth(),
        data.endDate.getDate(),
      );

      if (endDay < startDay) {
        ctx.addIssue({
          code: "custom",
          path: ["endDate"],
          message: "End date cannot be before start date",
        });
      }
    }
  });

export type DiscountCodeFormValues = z.infer<typeof discountCodeSchema>;

export const discountCodeDefaultValues: DiscountCodeFormValues = {
  code: "",
  name: "",
  discountType: "FIXED",
  percentage: undefined,
  amount: undefined,
  startDate: undefined,
  endDate: undefined,
  usageLimit: 1,
};

export const stockSchema = z
  .number()
  .int("Stock must be an integer")
  .min(0, "Stock cannot be negative")
  .max(2147483647, "Stock is too large");
