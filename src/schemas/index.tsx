import * as z from 'zod';

const selectArrayField = (msg: string) => z.array(z.string()).min(1, msg).default([]);
const inputField = (msg: string) => z.string().min(1, msg);
const number = (msg: string) => z.coerce.number().refine((v) => v > 0, { message: msg });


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

export const NewApplicationSchema = z.object({
  jobTitle: selectArrayField('Please select your job title'),
  department: inputField('Enter applicant department'),
  jobDescription: inputField('Enter job description'),
  experienceLevel: selectArrayField('Enter experience level'),
  qualification: selectArrayField('Enter Qualification'),
  gender: selectArrayField('Select Gender'),
  location: inputField('Enter Application location'),
  vacancies: number('Enter vacancy number'),
  status: selectArrayField('true'),
});

export const NewInterviewsSchema = z.object({
  interviewTitle: inputField('Enter interview title'),
  interviewType: selectArrayField('Enter interview title'),
  vacantJobRoles: selectArrayField('Enter interview title'),
  interviewers: selectArrayField('Enter interviewer'),
  department: selectArrayField('Enter department'),
  applicants: selectArrayField('Enter applicants'),
  interviewDate: inputField('Enter interview date'),
  interviewStartTime: inputField('Enter interview start time'),
  interviewEndTime: inputField('Enter interview end time'),
  interviewVenue: inputField('Enter interview location')
})

export const DrawerSchema = z.object({
  fullName: inputField('Enter full name'),
  email: inputField('Enter email'),
  phoneNumber: inputField('Enter phone number'),
  postionTitle: inputField('Enter position title'),
  startDateTime: inputField('Enter start date time'),
  expectedCompletedDate: inputField('Enter expected completed date'),
  experienceLevel: selectArrayField('Enter experience level'),
  qualification: selectArrayField('Enter Qualification'),
  requiredSkill: inputField('Enter required skill'),
  dateCreated: inputField('Enter date created'),
  interviewAssessmentForm: inputField('Enter interview'),
  lineManager: inputField('Enter line manager'),
  budget: inputField('Enter budget'),
  comments: inputField('Enter comments'),
})

export const CaseStudySchema = z.object({
  role: selectArrayField('Enter role'),
  department: selectArrayField('Enter department'),
  applicationStage: selectArrayField('Enter application stage'),
  recruiter: selectArrayField('Enter recruiter'),
  duration: inputField('Enter duration'),
  dueDate: inputField('Enter due date'),
  caseStudy: inputField('Enter case study'),
  submitedDate: inputField('Enter submited date'),
})

export const RecruiterSchema = z.object({
  firstName: inputField('Enter name'),
  lastName: inputField('Enter last name'),
  email: inputField('Enter email'),
  phoneNumber: inputField('Enter phone number'),
})

export const OrganizationalDetailsSchema = z.object({
  organizationName: inputField('Enter organization name'),
  organizationAddress: inputField('Enter organization address'),
  organizationEmail: inputField('Enter organization email'),
  postalCode: inputField('Enter organization phone number'),
  organizationWebsite: inputField('Enter organization website'),
})

export const ConsentFormSchema = z.object({
  surname: inputField('Enter surname'),
  otherNames: inputField('Enter other names'),
  homeAddress: inputField('Enter home address'),
  telephone: inputField('Enter telephone'),
  email: inputField('Enter email'),
  sex: selectArrayField('Enter sex'),
  age: number('Enter age'),
  dateOfBirth: inputField('Enter date of birth'),
  nationality: inputField('Enter nationality'),
  stateOfOrigin: inputField('Enter state of origin'),
  maritalStatus: selectArrayField('Enter marital status'),
  marraigeDate: inputField('Enter marraige date'),
  spouseName: inputField('Enter spouse name'),
  childrenNames: inputField('Enter children names'),
  nextOfKinName: inputField("Enter next of kin's name"),
  nextOfKinRelationship: selectArrayField("Enter next of kin's relationship"),
  nextOfKinDateOfBirth: inputField("Enter next of kin's date of birth"),
  nextOfKinContact: inputField("Enter next of kin's contact"),
  nextOfKinAddress: inputField("Enter next of kin's address"),
})

export const AssessmentFormDateSchema = z.object({
  jobRole: selectArrayField('Enter job role'),
  panelist: selectArrayField('Enter panelist'),
  candidate: selectArrayField('Enter candidate'),
  interviewStage: selectArrayField('Enter interview stage'),
  candidateEmail: inputField('Enter candidate email'),
  technicalSkill: selectArrayField('Enter technical skill'),
  businessFinancials: selectArrayField('Enter business financials'),
  relationship: selectArrayField('Enter relationship'),
  leadership: selectArrayField('Enter leadership'),
  overallRating: number('Enter overall rating'),
})

export const LeaveFormDataSchema = z.object({
  policyName: inputField('Enter policy name'),
  policyInfo: inputField('Enter policy info'),
  leavePaymentMethod: selectArrayField('Enter leave payment method'),
  policyDependent: selectArrayField('Enter policy dependent'),
  employeeCategory: selectArrayField('Enter employee category'),
  paygrade: selectArrayField('Enter paygrade'),
  serviceEligiblity: selectArrayField('Enter service eligiblity'),
  leavePolicyNature: selectArrayField('Enter leave policy nature'),
  eligiblityGender: selectArrayField('Enter eligiblity gender'),
  visibilityToEmployees: selectArrayField('Enter visibility to employees'),
  restrictAccess: selectArrayField('Enter restrict access'),
  backdateLeaveRequests: selectArrayField('Backdate leave requests'),
  provideLeaveReason: selectArrayField('Provide leave reason'),
  disableReliefOfficer: selectArrayField('Disable relief officer'),
  includeWeekends: selectArrayField('Include weekends'),
  includePublicHolidays: selectArrayField('Include public holidays'),
})

export const RequestLeaveSchema = z.object({
  leaveType: selectArrayField('Enter leave type'),
  duration: number('Enter duration'),
  lineManager: selectArrayField('Enter line manager'),
  reliefOfficer: selectArrayField('Enter relief officer'),
  leaveReason: inputField('Enter leave reason'),
})

export const UpdateAccountSchema = z.object({
  bank: selectArrayField('Enter bank'),
  accountNumber: inputField('Enter account number'),
  accountName: inputField('Enter account name'),
})

export const updateInvoiceSchema = z.object({
  notifyFinance: selectArrayField('Enter notify finance'),
  comments: inputField('Enter comments'),
})


export const RequestHireSchema = z.object({
  position: inputField('Enter position'),
  jobDescription: inputField('Enter job description'),
  experienceLevel: selectArrayField('Enter job experience'),
  requiredSkills: selectArrayField('Enter required skills'),
  vacancies: number('Enter vacancies'),
  qualifications: selectArrayField('Enter qualifications'),
  budget: inputField('Enter budget'),
  startDate: inputField('Enter start date'),
  comments: inputField('Enter comments'),
})

export type OrganizationalDetailsFormData = z.infer<typeof OrganizationalDetailsSchema>
export type RecruiterFormData = z.infer<typeof RecruiterSchema>
export type CaseStudyFormData = z.infer<typeof CaseStudySchema>
export type DrawerFormData = z.infer<typeof DrawerSchema>
export type InterviewsFormData = z.infer<typeof NewInterviewsSchema>
export type ApplicationFormData = z.infer<typeof NewApplicationSchema>
export type ConsentFormFormData = z.infer<typeof ConsentFormSchema>
export type AssessmentFormData = z.infer<typeof AssessmentFormDateSchema>
export type LeaveFormData = z.infer<typeof LeaveFormDataSchema>
export type RequestLeaveFormData = z.infer<typeof RequestLeaveSchema>
export type UpdateAccountFormData = z.infer<typeof UpdateAccountSchema>
export type UpdateInvoiceFormData = z.infer<typeof updateInvoiceSchema>
export type RequestHireFormData = z.infer<typeof RequestHireSchema>

export type LoginFormData = z.input<typeof loginSchema>;
export type ForgotPasswordFormData = z.input<typeof forgotPasswordSchema>;