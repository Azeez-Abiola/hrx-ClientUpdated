import { CgSpinner } from "react-icons/cg"

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost"
type ButtonSize = "sm" | "md" | "lg"

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  fullWidth?: boolean
  loading?: boolean
  loadingText?: string
  icon?: React.ReactNode
  iconPosition?: "left" | "right"
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: "!bg-[linear-gradient(94.46deg,#406771_-14.12%,#B35661_18.02%,#B34417_43.62%,#8A29E7_72.78%,#CCA2F5_109.68%)]  !text-white !px-4 !py-2 !font-semibold !rounded-[8px] !font-semibold",
  secondary: "!bg-gray-900 !border !border-[#D0D5DD] !text-white !px-4 !py-2 !rounded-[8px] !font-semibold",
  outline: "!bg-transparent !border !border-[#344054] !text-[#344054] !px-4 !py-2 !rounded-[8px] !font-semibold",
  ghost: "!bg-transparent !border !border-[#D0D5DD] !text-[#344054] !px-4 !py-2 !rounded-[8px] !font-semibold",
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5",
  md: "px-4 py-2",
  lg: "px-8 py-4 w-full",
}

export const Button = ({
  children,
  variant = "primary",
  size = "md",
  ...props
}: ButtonProps) => {
  const base =
    "cursor-pointer inline-flex items-center text-sm font-bold justify-center rounded-[4px] tracking-tight transition-colors duration-200 focus:outline-none focus:ring-0 focus:ring-offset-0 disabled:opacity-50 disabled:cursor-not-allowed"

  const combinedClassName = [
    base,
    variantStyles[variant],
    sizeStyles[size],
    props.fullWidth ? "w-full" : "",
    props.loading ? "cursor-wait" : "",
    props.className,
  ]
    .filter(Boolean)
    .join(" ")

  return (
    <button
      type={props.type ?? "button"}
      className={combinedClassName}
      {...props}
    >
      {props.loading ? (
        <>
          <CgSpinner size={12} className="mr-2 h-4 w-4 animate-spin" />
          {props.loadingText}
        </>
      ) : (
        <>
          {props.icon && props.iconPosition === "left" && (
            <span className="mr-2">{props.icon}</span>
          )}
          {children}
          {props.icon && props.iconPosition === "right" && (
            <span className="ml-2">{props.icon}</span>
          )}
        </>
      )}
    </button>
  )
}