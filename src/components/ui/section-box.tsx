import { Box, BoxProps } from "@chakra-ui/react"

type SectionBoxProps = BoxProps & {
  className?: string
}

export const SectionBox = ({ className, ...props }: SectionBoxProps) => {
  const base = 'bg-white p-4 rounded-[12px] border shadow-xs'
  return (
    <Box
      borderColor='#EAECF0'
      className={`${base} ${className ?? ''}`}
      {...props}
    />
  )
}