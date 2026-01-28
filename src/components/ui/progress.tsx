import { Progress as ChakraProgress, IconButton } from "@chakra-ui/react"
import { forwardRef } from "react"
import { HiOutlineInformationCircle } from "react-icons/hi"
import { ToggleTip } from "./toggle-tip"

export interface ProgressBarProps extends ChakraProgress.TrackProps {
  rangeProps?: React.ComponentProps<typeof ChakraProgress.Range>;
}

export const ProgressBar = forwardRef<HTMLDivElement, ProgressBarProps>(function ProgressBar(
  { rangeProps, ...props }, ref
) {
  const defaultRangeStyle = {
    bgGradient:
      "linear-gradient(94.46deg,#406771 -14.12%,#B35661 18.02%,#B34417 43.62%,#8A29E7 72.78%,#CCA2F5 109.68%)",
    transitionProperty: "width",
    transitionDuration: "300ms",
    transitionTimingFunction: "ease-out",
    borderRadius: 'md',

  } as const;

  return (
    <ChakraProgress.Track {...props} ref={ref} bg='#EAECF0' rounded='xl'>
      <ChakraProgress.Range
        {...{ css: defaultRangeStyle, ...rangeProps }}
      />
    </ChakraProgress.Track>
  )
})

export const ProgressRoot = ChakraProgress.Root
export const ProgressValueText = ChakraProgress.ValueText


export interface ProgressLabelProps extends ChakraProgress.LabelProps {
  info?: React.ReactNode
}

export const ProgressLabel = forwardRef<HTMLDivElement, ProgressLabelProps>(
  function ProgressLabel(props, ref) {
    const { children, info, ...rest } = props
    return (
      <ChakraProgress.Label {...rest} ref={ref}>
        {children}
        {info && (
          <ToggleTip content={info}>
            <IconButton variant="ghost" aria-label="info" size="2xs" ms="1">
              <HiOutlineInformationCircle />
            </IconButton>
          </ToggleTip>
        )}
      </ChakraProgress.Label>
    )
  },
)