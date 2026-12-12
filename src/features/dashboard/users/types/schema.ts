import { z } from "zod";

export const userRoleSchema = z.enum(["USER", "ADMIN"]);

export const updateUserRoleSchema = z.object({
  userId: z.string().min(1, "User id is required"),
  role: userRoleSchema,
});

export const updateUserBanStatusSchema = z.object({
  userId: z.string().min(1, "User id is required"),
  isBanned: z.boolean(),
  reason: z
    .string()
    .trim()
    .max(500, "Ban reason cannot exceed 500 characters")
    .optional(),
});

export type UpdateUserRoleInput = z.infer<typeof updateUserRoleSchema>;
export type UpdateUserBanStatusInput = z.infer<
  typeof updateUserBanStatusSchema
>;
