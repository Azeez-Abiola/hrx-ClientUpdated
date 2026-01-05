import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import axios from "axios";
import dayjs from "dayjs";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatErrorMessage = (error: Error) => {
  if (axios.isAxiosError(error) && error.response) {
    return error.response.data.message;
  }
  return error.message;
};

export const formatDate = (date: string | Date | number) => {
  return dayjs(date).format("DD MMM, YYYY");
};

export function formatDateTime(
  input: string | number | Date,
  opts?: { locale?: string; timeZone?: string }
) {
  const { locale = undefined, timeZone } = opts ?? {};
  const d = new Date(input);
  if (isNaN(d.getTime())) return "—";

  const dm = new Intl.DateTimeFormat(locale, {
    day: "2-digit",
    month: "short",
    timeZone,
  }).format(d);

  const parts = new Intl.DateTimeFormat(locale, {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone,
  }).formatToParts(d);

  const hour = parts.find(p => p.type === "hour")?.value ?? "";
  const minute = parts.find(p => p.type === "minute")?.value ?? "";
  const dayPeriod = (parts.find(p => p.type === "dayPeriod")?.value ?? "").toLowerCase();

  return `${dm} at ${hour}:${minute}${dayPeriod}`;
};

export const openPdfInNewTab = (pdfFile: any) => {
  const pdfUrl = `/docs/${pdfFile}`;
  window.open(pdfUrl, "_blank", "noopener,noreferrer");
};

export const isUserRoute = location.pathname.startsWith("/user");