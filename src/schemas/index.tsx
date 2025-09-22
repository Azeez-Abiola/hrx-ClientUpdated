import * as z from "zod";

const inputField = (msg: string) => z.string().min(1, msg);

export const loginSchema = z.object({
  email: inputField("Email is required"),
  password: inputField("Password is required"),
});

export const forgotPasswordSchema = z.object({
  email: inputField("Email is required"),
})

export type LoginFormData = z.infer<typeof loginSchema>;
export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;