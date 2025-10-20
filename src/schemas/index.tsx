import * as z from 'zod';

const selectArrayField = (msg: string) => z.array(z.string()).min(1, msg).default([]);
const inputField = (msg: string) => z.string().min(1, msg);
const number = (msg: string) => z.coerce.number().refine((v) => v > 0, { message: msg });

export const loginSchema = z.object({
  email: inputField('Email is required'),
  password: inputField('Password is required'),
  rememberMe: z.boolean().default(false)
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

export type DrawerFormData = z.infer<typeof DrawerSchema>
export type InterviewsFormData = z.infer<typeof NewInterviewsSchema>
export type ApplicationFormData = z.infer<typeof NewApplicationSchema>

export type LoginFormData = z.infer<typeof loginSchema>;
export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;
