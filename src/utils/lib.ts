import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import axios from "axios";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatErrorMessage = (error: Error) => {
  if (axios.isAxiosError(error) && error.response) {
    return error.response.data.message;
  }
  return error.message;
};
