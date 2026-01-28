import z, { inputField } from '.';

export const InsuranceNomineeSchema = z.object({
  fullName: inputField('Full name is required'),
  relationship: inputField('Relationship is required'),
  percentage: z.coerce
    .number()
    .min(1, 'Percentage must be greater than 0')
    .max(100, 'Percentage cannot exceed 100'),
});

export const LifeInsuranceSchema = z.object({
  insuranceNominees: z.array(InsuranceNomineeSchema).min(1, 'At least one nominee is required'),
  signature: z.any().refine((file) => file, 'Signature is required'),
});

export const EmergencyContactSchema = z.object({
  name: inputField('Full name is required'),
  relationship: inputField('Relationship is required'),
  primaryPhoneNumber: inputField('Primary phone number is required'),
  secondaryPhoneNumber: z.string().optional(),
  email: z.string().min(1, 'Email is required'),
  bloodGroup: inputField('Blood group is required'),
  allergies: z.string().optional(),
  hasDisabilityRequiringAccommodation: z.boolean(),
  disabilityDetails: z.string().optional(),
  hasSpecialNeedsConsiderations: z.boolean(),
  specialNeedsConsiderationDetails: z.string().optional(),
});

export const nextOfKinSchema = z.object({
  name: inputField('Enter name of next of kin').optional(),
  relationship: inputField('Enter relationship of next of kin').optional(),
  dateOfBirth: inputField(' Enter date of birth of next of kin').optional(),
  address: inputField(' Enter address of next of kin').optional(),
  contact: inputField(' Enter contact details of next of kin').optional(),
});

export const refereeSchema = z.object({
  name: inputField(' Enter name of referee 1').optional(),
  address: inputField(' Enter address of referee 1').optional(),
  contact: inputField(' Enter contact details of referee 1').optional(),
  email: inputField(' Enter email of referee 1').optional(),
});

export const BioDataSchema = z.object({
  name: inputField(' Enter name').optional(),
  convictionDetails: inputField('Enter details of conviction').optional(),
  isConflicted: z.boolean().optional(),
  conflictDetails: inputField(' Enter details of conflict').optional(),
  disability: inputField(' Enter disability').optional(),
  maritalStatus: inputField('Marital status is required'),
  spouseName: inputField(' Enter name of your spouse').optional(),
  nextOfKin: nextOfKinSchema.optional(),
  spousePhone: inputField('Enter phone number of your spouse').optional(),
  dateOfMarriage: inputField(' Enter date of marriage').optional(),
  numberofChildren: inputField('Enter names of your children').optional(),
  conflictOfInterestDetails: inputField(' Enter details of conflict of interest').optional(),
  conflictOfInterestRelationship: inputField(
    ' Enter relationship of conflict of interest',
  ).optional(),
  referee1: refereeSchema.optional(),
  referee2: refereeSchema.optional(),
});

export const BankDetailsSchema = z.object({
  bankName: inputField('Enter bank name'),
  accountNumber: inputField('Enter account number'),
  sortCode: inputField('Enter sort code ').optional(),
  pensionFundAccountName: inputField('Enter pension fund account name'),
  pensionFundAccountNumber: inputField('Enter pension fund account number'),
  nhfAccountName: inputField('Enter national housing fund account name'),
  nhfAccountNumber: inputField('Enter national housing fund account number'),
  payeeName: inputField('Enter payee name'),
  payeeTaxNumber: inputField('Enter payee tax number'),
  payeeTaxState: inputField('Enter payee tax state'),
});

export type LifeInsuranceFormData = z.infer<typeof LifeInsuranceSchema>;
export type BioDataFormData = z.infer<typeof BioDataSchema>;
export type BankDetailsFormData = z.infer<typeof BankDetailsSchema>;
export type EmergencyContactFormData = z.infer<typeof EmergencyContactSchema>;
