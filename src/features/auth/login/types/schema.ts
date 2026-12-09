import z from "zod";
import { emailSchema, loginPasswordSchema } from "../../types/credentials";
export const loginSchema = z.object({
  email: emailSchema,
  password: loginPasswordSchema,
});
export type LoginFormValues = z.infer<typeof loginSchema>;
export const loginFormDefaultValues: LoginFormValues = {
  email: "",
  password: "",
};
