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
    insuranceNominees: z.array(InsuranceNomineeSchema).min(1, "At least one nominee is required"),
    signature: z.any().refine((file) => file, "Signature is required"),
});

export const EmergencyContactSchema = z.object({
    name: inputField("Full name is required"),
    relationship: inputField("Relationship is required"),
    primaryPhoneNumber: inputField("Primary phone number is required"),
    secondaryPhoneNumber: inputField("Secondary phone number is required"),
    email: z.string().min(1, "Email is required"),
    bloodGroup: inputField("Blood group is required"),
    allergies: inputField("Allergies is required"),
    hasDisabilityRequiringAccommodation: z.boolean(),
    disabilityDetails: z.string().optional(),
    hasSpecialNeedsConsiderations: z.boolean(),
    specialNeedsConsiderationDetails: z.string().optional(),
});

export type LifeInsuranceFormData = z.infer<typeof LifeInsuranceSchema>;

export type EmergencyContactFormData = z.infer<typeof EmergencyContactSchema>;