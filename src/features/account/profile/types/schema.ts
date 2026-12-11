import z from "zod";
import { newPasswordSchema } from "@/features/auth/types/credentials";

export const profileSchema = z.object({
  firstName: z
    .string()
    .trim()
    .max(50, "First name must be less than 50 characters")
    .refine((value) => value.length === 0 || value.length >= 2, {
      message: "First name must be at least 2 characters",
    }),
  lastName: z
    .string()
    .trim()
    .max(50, "Last name must be less than 50 characters")
    .refine((value) => value.length === 0 || value.length >= 2, {
      message: "Last name must be at least 2 characters",
    }),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Invalid email address")
    .max(254, "Email must be less than 255 characters"),
  phoneNumber: z
    .string()
    .trim()
    .refine((value) => value.length === 0 || /^09\d{9}$/.test(value), {
      message: "Phone number must be a valid mobile number",
    }),
  userName: z
    .string()
    .trim()
    .min(1, "Username is required")
    .max(50, "Username must be less than 50 characters"),
});

export type ProfileFormValue = z.infer<typeof profileSchema>;

export const passwordUpdateSchema = z.object({
  currentPassword: z.string().min(1, "Please enter current password!").max(1024),
  newPassword: newPasswordSchema,
});

export const passwordSchema = z
  .object({
    currentPassword: z.string().min(1, "Please enter current password!").max(1024),
    newPassword: newPasswordSchema,
    confirmPassword: z.string().min(1, "Please confirm your new password"),
  })
  .superRefine((data, ctx) => {
    if (data.newPassword !== data.confirmPassword) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Passwords do not match",
        path: ["confirmPassword"],
      });
    }
  });

export const passwordFormDefaultValue = {
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};

export type PasswordFormValue = z.infer<typeof passwordSchema>;
