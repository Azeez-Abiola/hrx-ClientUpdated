import * as z from "zod";

const inputField = (msg: string) => z.string().min(1, msg);

export const InsuranceNomineeSchema = z.object({
    fullName: inputField("Full name is required"),
    relationship: inputField("Relationship is required"),
    percentage: z.coerce
        .number()
        .min(1, "Percentage must be greater than 0")
        .max(100, "Percentage cannot exceed 100"),
});

export const LifeInsuranceSchema = z.object({
    nominees: z.array(InsuranceNomineeSchema).min(1, "At least one nominee is required"),
});

export type LifeInsuranceFormData = z.infer<typeof LifeInsuranceSchema>;
