import z from "zod";
import {
  emailSchema,
  newPasswordSchema,
  userNameSchema,
} from "@/features/auth/types/credentials";

export const myAccountSchema = z
  .object({
    email: emailSchema,
    userName: userNameSchema,
    currentPassword: z.string().max(1024),
    password: z.union([z.literal(""), newPasswordSchema]),
    confirmPassword: z.string().max(1024),
  })
  .superRefine((data, ctx) => {
    if (data.password !== data.confirmPassword) {
      ctx.addIssue({
        code: "custom",
        message: "New passwords do not match",
        path: ["confirmPassword"],
      });
    }

    if (data.password && !data.currentPassword) {
      ctx.addIssue({
        code: "custom",
        message: "Current password is required to change your password",
        path: ["currentPassword"],
      });
    }
  });

export type MyAccountFormValues = z.infer<typeof myAccountSchema>;

export const myAccountDefaultValues: MyAccountFormValues = {
  email: "",
  userName: "",
  currentPassword: "",
  password: "",
  confirmPassword: "",
};

export type UpdateMyAccountData = MyAccountFormValues;
