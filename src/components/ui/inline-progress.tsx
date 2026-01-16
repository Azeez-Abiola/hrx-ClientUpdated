import { HStack, Text } from "@chakra-ui/react";
import { ProgressBar, ProgressRoot } from "./progress";


const clamp = (n: number) => Math.max(0, Math.min(100, n));

export const parseToPercent = (v: number | string): number => {
  if (typeof v === "number" && Number.isFinite(v)) return clamp(v);

  if (typeof v === "string") {
    const s = v.trim();

    // fraction style: 4/12%
    if (s.includes("/")) {
      const noPct = s.replace("%", "");
      const [num, den] = noPct.split("/").map((x) => parseFloat(x));
      if (Number.isFinite(num) && Number.isFinite(den) && den > 0) {
        return clamp((num / den) * 100);
      }
    }

    // percent style: 72%
    if (s.endsWith("%")) {
      const n = parseFloat(s.slice(0, -1));
      if (Number.isFinite(n)) return clamp(n);
    }

    const n = parseFloat(s);
    if (Number.isFinite(n)) return clamp(n);
  }

  return 0;
};

type InlineProgressProps = {
  value: number | string;
  showPercent?: boolean;
  containerProps?: React.ComponentProps<typeof HStack>;
  trackProps?: React.ComponentProps<typeof ProgressBar>;
  rangeProps?: React.ComponentProps<any>;
  percentFormatter?: (v: number) => string;
  rightSlot?: React.ReactNode;
  w?: number | string;
  bg?: string
  border?: string
  h?: string | number
};

export const InlineProgress: React.FC<InlineProgressProps> = ({
  value,
  showPercent = false,
  containerProps,
  trackProps,
  rangeProps,
  percentFormatter = (v) => `${Math.round(v)}%`,
  rightSlot,
  w,
  bg = 'white',
  border,
  h = '52px'
}) => {
  const percent = parseToPercent(value);

  const displayText =
    typeof value === "string" && value.trim() !== ""
      ? value.trim()
      : percentFormatter(percent);

  return (
    <HStack h={h} bg={bg} border={border} className="rounded-[8px] p-3" {...containerProps}>
      <ProgressRoot value={percent} max={100} w={w}>
        <ProgressBar {...trackProps} rangeProps={rangeProps} />
      </ProgressRoot>
      {rightSlot ?? (showPercent ? <Text color="#344054">{displayText}</Text> : null)}
    </HStack>
  );
};