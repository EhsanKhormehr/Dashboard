import z from "zod";
export const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .max(254)
  .email("Invalid email address");
export const userNameSchema = z
  .string()
  .trim()
  .min(1, "Username is required")
  .max(50);
export const loginPasswordSchema = z
  .string()
  .min(1, "Password is required")
  .max(1024);
export const newPasswordSchema = z
  .string()
  .min(15, "Use at least 15 characters")
  .refine(
    (value) => new TextEncoder().encode(value).length <= 72,
    "Password must be at most 72 UTF-8 bytes with bcrypt",
  );
