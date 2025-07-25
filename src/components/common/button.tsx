import { CgSpinner } from "react-icons/cg";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg" | "xl";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  loading?: boolean;
  loadingText?: string;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: "bg-gradient-to-r from-[#406771] via-[#B35661] via-[#B34417] via-[#8A29E7] to-[#CCA2F5] text-white px-4 py-2 rounded",
  secondary: "bg-white border border-[#D0D5DD] text-black px-4 py-2 rounded",
  outline: "border border-[#D0D5DD] text-[#6A6C88]",
  ghost: "bg-[#F2F3FD] py-3 font-bold text-[#6A6C88]",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5",
  md: "px-4 py-2",
  lg: "px-6 py-3 h-[40px]",
  xl: "px-8 py-4",
};

export const Button = ({
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  loading = false,
  loadingText = "",
  disabled = false,
  icon,
  iconPosition = "left",
  className = "",
  type = "button",
  ...props
}: ButtonProps) => {
  const base =
    "inline-flex items-center text-sm font-bold justify-center rounded-[4px] tracking-tight transition-colors duration-200 focus:outline-none focus:ring-0 focus:ring-offset-0 disabled:opacity-50 disabled:cursor-not-allowed";

  const combinedClassName = [
    base,
    variantStyles[variant],
    sizeStyles[size],
    fullWidth ? "w-full" : "",
    loading ? "cursor-wait" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button type={type} className={combinedClassName} disabled={disabled || loading} {...props}>
      {loading ? (
        <span className="flex items-center gap-2">
          <CgSpinner size={12} className="mr-2 h-4 w-4 animate-spin" />
          {loadingText || children}
        </span>
      ) : (
        <span className="flex items-center"> {icon && iconPosition === "left" && ( <span className="mr-2">{icon}</span> )}
          {children}
          {icon && iconPosition === "right" && ( <span className="ml-2">{icon}</span> )}
        </span>
      )}
    </button>
  );
};
