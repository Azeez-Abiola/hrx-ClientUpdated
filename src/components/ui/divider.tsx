import { Box, BoxProps } from "@chakra-ui/react";

type DividerProps = BoxProps & {
  orientation?: 'horizontal' | 'vertical';
  className?: string;
};

export const Divider = ({ orientation = 'horizontal', className, ...props }: DividerProps) => {
  const base = 'bg-[#EAECF0] my-5';
  const size =
    orientation === 'vertical'
      ? 'w-px h-auto'
      : 'h-px w-full';

  return (
    <Box
      className={`${base} ${size} ${className ?? ''}`}
      my={orientation === 'horizontal' ? 6 : undefined}
      {...props}
    />
  )
};