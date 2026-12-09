import z from "zod";
import { newPasswordSchema } from "@/features/auth/types/credentials";

export const myAccountSchema = z.object({
  email: z
    .string()
    .min(1, "Email field is required!")
    .email("Please enter valid email!"),
  currentPassword: z.string().max(1024),
  password: z.union([
    z.literal(""),
    newPasswordSchema,
  ]),
  userName: z.string().min(1, "Username field is required!"),
});

export type MyAccountFormValues = z.infer<typeof myAccountSchema>;

export const myAccountDefaultValues = {
  email: "",
  password: "",
  currentPassword: "",
  userName: "",
};

export type UpdateMyAccountData = {
  email: string;
  userName: string;
  password?: string;
  currentPassword?: string;
};
