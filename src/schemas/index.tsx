import * as z from 'zod';

const selectArrayField = (msg: string) => z.array(z.string()).min(1, msg).default([]);
const inputField = (msg: string) => z.string().min(1, msg);
const number = (msg: string) => z.coerce.number().refine((v) => v > 0, { message: msg });

export const loginSchema = z.object({
  email: inputField('Email is required'),
  password: inputField('Password is required'),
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
  status: selectArrayField('true')
})

export const NewInterviews = z.object({

})

export type ApplicationFormData = z.infer<typeof NewApplicationSchema>;

export type LoginFormData = z.infer<typeof loginSchema>;
export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;
