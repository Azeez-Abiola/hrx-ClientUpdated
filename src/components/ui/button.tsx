import { IconButton } from "@chakra-ui/react"
import { CgChevronRight, CgSpinner } from "react-icons/cg"
import { IoMdMore } from "react-icons/io"

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost"
type ButtonSize = "sm" | "md" | "lg" | "auto"

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  fullWidth?: boolean
  loading?: boolean
  loadingText?: string
  icon?: React.ReactNode
  iconColor?: string
  iconPosition?: "left" | "right"
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: "bg-[linear-gradient(94.46deg,#406771_-14.12%,#B35661_18.02%,#B34417_43.62%,#8A29E7_72.78%,#CCA2F5_109.68%)] text-white border-[#7F56D9]",
  secondary: "bg-gray-900 border-[#D0D5DD] text-white",
  outline: "bg-white border-[#D0D5DD] text-[#344054] shadow-xs",
  ghost: "bg-[#F9FAFB] border-[#D0D5DD] text-[#344054] shadow-xs",
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: "w-[50px]",
  md: "w-[252px]",
  lg: "w-full",
  auto: "w-auto",
}

export const Button = ({
  children,
  variant = "primary",
  size = "auto",
  icon,
  iconColor,
  iconPosition = "left",
  loading,
  loadingText,
  fullWidth,
  ...props
}: ButtonProps) => {
  const base =
    "cursor-pointer inline-flex items-center px-4 py-2 text-sm font-semibold rounded-[8px] border justify-center tracking-tight transition-colors duration-200 focus:outline-none focus:ring-0 focus:ring-offset-0 disabled:opacity-50 disabled:cursor-not-allowed"

  const combinedClassName = [
    base,
    variantStyles[variant],
    sizeStyles[size],
    props.className,
  ]
    .filter(Boolean)
    .join(" ")

  const iconStyle = iconColor ? { color: iconColor } : undefined

  return (
    <button
      type={props.type ?? "button"}
      className={combinedClassName}
      {...props}
    >
      {loading ? (
        <>
          <CgSpinner size={12} className="mr-2 h-4 w-4 animate-spin" />
          {loadingText}
        </>
      ) : (
        <>
          {icon && iconPosition === "left" && (
            <span className="mr-2" style={iconStyle}>{icon}</span>
          )}
          {children}
          {icon && iconPosition === "right" && (
            <span className="ml-2" style={iconStyle}>{icon}</span>
          )}
        </>
      )}
    </button>
  )
};

type IconBtnProps = { bg?: string; h?: string; color?: string }

export const MoreButton = ({ bg = "#F9FAFB", h, color = "#98A2B3" }: IconBtnProps) => (
  <IconButton bg={bg} color={color} rounded="lg" h={h}>
    <IoMdMore />
  </IconButton>
);

export const RightButton = ({ bg = "#F9FAFB", h, color = "#98A2B3" }: IconBtnProps) => (
  <IconButton bg={bg} color={color} rounded="lg" h={h}>
    <CgChevronRight />
  </IconButton>
);