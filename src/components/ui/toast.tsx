import React from "react";
import { Toaster, toast } from "sonner";
import { LuX } from "react-icons/lu";

type ToastVariant = "success" | "error" | "info" | "loading";

type NotifyOptions = {
  style?: React.CSSProperties;
  icon?: React.ReactNode | null;
  duration?: number;
  description?: React.ReactNode;
};

const baseStyle: React.CSSProperties = {
  border: "1px solid #D0D5DD",
  background: "white",
  color: "#101828",
  fontWeight: 600,
  textAlign: "left",
  fontSize: "14px",
  padding: "8px 10px",
  borderRadius: "12px",
  wordBreak: "break-word",
  position: "relative",
};

const Icons: Record<ToastVariant, React.ReactNode | null> = {
  success: <img src="/icons/toast/success.svg" alt="success" />,
  error: <img src="/icons/toast/error.svg" alt="error" />,
  info: <img src="/icons/toast/warning.svg" alt="info" />,
  loading: <img src="/icons/toast/loading.svg" alt="loading" />,
};

const variantDefaults: Record<ToastVariant, NotifyOptions> = {
  success: { icon: Icons.success },
  error: { icon: Icons.error },
  info: { icon: Icons.info },
  loading: { icon: Icons.loading, duration: 5000 },
};

export function ToasterHost() {
  return (
    <Toaster
      position="top-center"
      toastOptions={{
        duration: 5000,
        style: baseStyle,
      }}
      icons={{
        success: Icons.success,
        error: Icons.error,
        info: Icons.info,
        loading: Icons.loading,
      }}
    />
  );
}

export function notify(variant: ToastVariant, message: string, opts?: NotifyOptions) {
  const merged = {
    style: {
      ...baseStyle,
      ...(opts?.style || {}),
    },
    icon: opts?.icon !== undefined ? opts.icon : Icons[variant],
    duration: opts?.duration ?? 3500,
    description: opts?.description,
    action: {
      label: <span className="toast-close-button" aria-hidden="true"><LuX size={20} /></span>,
      onClick: (e: any) => {
        toast.dismiss(e);
      },
    },
  };

  switch (variant) {
    case "success":
      return toast.success(message, merged);
    case "error":
      return toast.error(message, merged);
    case "info":
      return toast.info(message, merged);
    case "loading":
      return toast(message, {
        ...merged,
        duration: opts?.duration !== undefined ? opts.duration : Infinity,
      });
  }
}

export const showSuccessToast = (msg: string, opts?: NotifyOptions) =>
  notify("success", msg, { ...variantDefaults.success, ...opts });

export const showErrorToast = (msg: string, opts?: NotifyOptions) =>
  notify("error", msg, { ...variantDefaults.error, ...opts });

export const showInfoToast = (msg: string, opts?: NotifyOptions) =>
  notify("info", msg, { ...variantDefaults.info, ...opts });

export const showLoadingToast = (msg: string, opts?: NotifyOptions) =>
  notify("loading", msg, { ...variantDefaults.loading, ...opts });

export function notifyPromise<T>(
  promise: Promise<T>,
  messages: {
    loading: string;
    success: string | ((val: T) => string);
    error: string | ((err: unknown) => string);
    info?: string | ((info: unknown) => string);
  }
) {
  const opts: any = {
    loading: messages.loading,
    success: messages.success as any,
    error: messages.error as any,
  };

  if (messages.info !== undefined) {
    opts.info = messages.info as any;
  }

  return toast.promise(promise, opts);
}