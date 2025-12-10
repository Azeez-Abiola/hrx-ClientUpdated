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

export type OrganizationalDetailsFormData = z.infer<typeof OrganizationalDetailsSchema>
export type RecruiterFormData = z.infer<typeof RecruiterSchema>
export type CaseStudyFormData = z.infer<typeof CaseStudySchema>
export type DrawerFormData = z.infer<typeof DrawerSchema>
export type InterviewsFormData = z.infer<typeof NewInterviewsSchema>
export type ApplicationFormData = z.infer<typeof NewApplicationSchema>

export type LoginFormData = z.input<typeof loginSchema>;
export type ForgotPasswordFormData = z.input<typeof forgotPasswordSchema>;