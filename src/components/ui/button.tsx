import React from 'react';
import { Icon, IconButton, type IconButtonProps } from '@chakra-ui/react';
import { CgChevronRight, CgSpinner } from 'react-icons/cg';
import { FiDownloadCloud } from 'react-icons/fi';
import { IoMdMore } from 'react-icons/io';
import { LuListFilter } from 'react-icons/lu';
import { IoChevronDownOutline } from 'react-icons/io5';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'purple' | 'plain' | 'darkGhost' | 'purplePlain';
type ButtonSize = 'sm' | 'md' | 'lg' | 'xl' | 'auto';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  loading?: boolean;
  loadingText?: string;
  icon?: React.ReactElement;
  iconColor?: string;
  iconPosition?: 'left' | 'right';
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-[linear-gradient(94.46deg,#406771_-14.12%,#B35661_18.02%,#B34417_43.62%,#8A29E7_72.78%,#CCA2F5_109.68%)] text-white border-[#7F56D9]',
  secondary: 'bg-gray-900 border-[#D0D5DD] text-white',
  outline: 'bg-white border-[#D0D5DD] text-[#344054] shadow-xs',
  ghost: 'bg-[#F9FAFB] border-[#D0D5DD] text-[#344054] shadow-xs',
  darkGhost: 'bg-[#182230] text-white border-none',
  purple: 'bg-[#6941C6] text-white h-[3rem]',
  plain: 'bg-transparent border-none text-[#344054] shadow-none',
  purplePlain: 'bg-white text-[#6941C6] border-[#D0D5DD]'
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'w-[50px]',
  md: 'w-[252px]',
  lg: 'w-full',
  xl: 'w-[288px] h-[72px] flex justify-start',
  auto: 'w-auto',
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button({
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
}, ref) {
  const base =
    'cursor-pointer inline-flex items-center justify-center px-4 py-2 h-[40px] text-sm font-semibold rounded-[8px] border tracking-tight transition-colors duration-200 focus:outline-none focus:ring-0 focus:ring-offset-0 disabled:opacity-50 disabled:cursor-not-allowed';

  const combinedClassName = [base, variantStyles[variant], sizeStyles[size], props.className]
    .filter(Boolean)
    .join(' ');

  const renderIcon = (pos: 'left' | 'right') =>
    icon && iconPosition === pos
      ? (
        <Icon className={pos === 'left' ? 'mr-1' : 'ml-1'} color={iconColor}>
          {React.cloneElement(icon as React.ReactElement<any>, {
            style: { color: iconColor || 'currentColor' }
          })}
        </Icon>
      )
      : null;

  return (
    <button ref={ref} type={props.type ?? 'button'} {...props} className={combinedClassName}>
      {loading ? (
        <>
          <CgSpinner size={12} className='mr-2 h-4 w-4 animate-spin' />
          {loadingText}
        </>
      ) : (
        <>
          {renderIcon('left')}
          {children}
          {renderIcon('right')}
        </>
      )}
    </button>
  );
});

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
  <IconButton bg={bg} rounded='lg' h={h} aria-label='More options' {...props}>
    <IoMdMore color={iconColor} />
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