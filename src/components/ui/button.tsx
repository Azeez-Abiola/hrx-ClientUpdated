import { IconButton, type IconButtonProps } from '@chakra-ui/react';
import { CgChevronRight, CgSpinner } from 'react-icons/cg';
import { FiDownloadCloud } from 'react-icons/fi';
import { IoMdMore } from 'react-icons/io';
import { LuListFilter } from 'react-icons/lu';
import { IoChevronDownOutline } from 'react-icons/io5';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'purple' | 'plain';
type ButtonSize = 'sm' | 'md' | 'lg' | 'auto';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  loading?: boolean;
  loadingText?: string;
  icon?: React.ReactNode;
  iconColor?: string;
  iconPosition?: 'left' | 'right';
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-[linear-gradient(94.46deg,#406771_-14.12%,#B35661_18.02%,#B34417_43.62%,#8A29E7_72.78%,#CCA2F5_109.68%)] text-white border-[#7F56D9]',
  secondary: 'bg-gray-900 border-[#D0D5DD] text-white',
  outline: 'bg-white border-[#D0D5DD] text-[#344054] shadow-xs',
  ghost: 'bg-[#F9FAFB] border-[#D0D5DD] text-[#344054] shadow-xs',
  purple: 'bg-[#6941C6] text-white h-[3rem]',
  plain: 'bg-transparent border-none text-[#344054] shadow-none'
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'w-[50px]',
  md: 'w-[252px]',
  lg: 'w-full',
  auto: 'w-auto',
};

export const Button = ({
  children,
  variant = 'primary',
  size = 'auto',
  icon,
  iconColor,
  iconPosition = 'left',
  loading,
  loadingText,
  fullWidth,
  ...props
}: ButtonProps) => {
  const base =
    'cursor-pointer inline-flex items-center px-4 py-2 h-[40px] text-sm font-semibold rounded-[8px] border justify-center tracking-tight transition-colors duration-200 focus:outline-none focus:ring-0 focus:ring-offset-0 disabled:opacity-50 disabled:cursor-not-allowed';

  const combinedClassName = [base, variantStyles[variant], sizeStyles[size], props.className]
    .filter(Boolean)
    .join(' ');

  const iconStyle = iconColor ? { color: iconColor } : undefined;

  return (
    <button type={props.type ?? 'button'} className={combinedClassName} {...props}>
      {loading ? (
        <>
          <CgSpinner size={12} className='mr-2 h-4 w-4 animate-spin' />
          {loadingText}
        </>
      ) : (
        <>
          {icon && iconPosition === 'left' && (
            <span className='mr-2' style={iconStyle}>
              {icon}
            </span>
          )}
          {children}
          {icon && iconPosition === 'right' && (
            <span className='ml-2' style={iconStyle}>
              {icon}
            </span>
          )}
        </>
      )}
    </button>
  );
};

type MoreButtonProps = Omit<IconButtonProps, 'aria-label'> & {
  bg?: string;
  h?: string | number;
  iconColor?: string;
  onClick?: () => void;
};

export const MoreButton = ({
  bg = 'transparent',
  h,
  iconColor = '#98A2B3',
  ...props
}: MoreButtonProps) => (
  <IconButton bg={bg} rounded='lg' h={h} aria-label='More options' color={iconColor} {...props}>
    <IoMdMore />
  </IconButton>
);

export const RightButton = ({
  bg = '#F9FAFB',
  h,
  iconColor = '#98A2B3',
  onClick,
  ...props
}: { onClick: React.MouseEventHandler<HTMLButtonElement> } & MoreButtonProps) => (
  <IconButton bg={bg} rounded='lg' h={h} onClick={onClick} aria-label='Right options' {...props}>
    <CgChevronRight color={iconColor} />
  </IconButton>
);

export const DownloadCsvButton = ({
  onClick,
}: {
  onClick: React.MouseEventHandler<HTMLButtonElement>;
}) => (
  <Button variant='outline' icon={<FiDownloadCloud />} onClick={onClick}>
    Download CSV
  </Button>
);

export const FilterButton = ({
  onClick,
}: {
  onClick: React.MouseEventHandler<HTMLButtonElement>;
}) => (
  <Button variant='outline' icon={<LuListFilter />} onClick={onClick}>
    Filters
    <IoChevronDownOutline className='ml-2' />
  </Button>
);
