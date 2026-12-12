
import z from "zod";

const publicImagePathSchema = z
  .string()
  .trim()
  .min(1, "Image path is required")
  .refine(
    (value) =>
      value.startsWith("/") &&
      !value.startsWith("//") &&
      !value.includes("..") &&
      !value.includes("\\"),
    "Use a valid image path from the public folder, e.g. /banner-1.png",
  );

const internalLinkSchema = z
  .string()
  .trim()
  .min(1, "Link is required")
  .refine(
    (value) => value.startsWith("/") && !value.startsWith("//"),
    "Please enter an internal link starting with /",
  );

export const bannerSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(100),
  imageUrl: publicImagePathSchema,
  linkUrl: internalLinkSchema,
  type: z.enum(["HERO", "PROMO"]),
  sortOrder: z.coerce.number<number>().int().min(0).max(9999),
  isActive: z.boolean(),
});

export type BannerFormValues = z.infer<typeof bannerSchema>;

export const bannerDefaultValues: BannerFormValues = {
  title: "",
  imageUrl: "",
  linkUrl: "",
  type: "HERO",
  sortOrder: 0,
  isActive: true,
};
