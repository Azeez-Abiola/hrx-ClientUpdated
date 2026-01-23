import z, { inputField } from '.';

export const loginSchema = z.object({
    email: z.string().min(1, "Email is required").email("Invalid email address"),
    password: z.string().optional(),
    otp: z.string().optional(),
    rememberMe: z.boolean().default(false),
})
    .superRefine((data, ctx) => {
        const isOnboarding = window.location.pathname.includes("/onboarding");

        if (isOnboarding) {
            if (!data.otp || data.otp.trim() === "") {
                ctx.addIssue({
                    code: "custom",
                    path: ["otp"],
                    message: "Unique code (OTP) is required",
                });
            }
        } else {
            if (!data.password || data.password.trim() === "") {
                ctx.addIssue({
                    code: "custom",
                    path: ["password"],
                    message: "Password is required",
                });
            }
        }
    });

export const forgotPasswordSchema = z.object({
    email: inputField('Email is required'),
});

export type LoginFormData = z.input<typeof loginSchema>;
export type ForgotPasswordFormData = z.input<typeof forgotPasswordSchema>;