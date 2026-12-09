import z from "zod";
import {
  emailSchema,
  userNameSchema,
  newPasswordSchema,
} from "../../types/credentials";
export const signUpSchema = z.object({
  email: emailSchema,
  userName: userNameSchema,
  password: newPasswordSchema,
});
export type SignUpFormValues = z.infer<typeof signUpSchema>;
export const signUpFormDefaultValues: SignUpFormValues = {
  email: "",
  password: "",
  userName: "",
};
