import { Badge, Box, Heading, HStack } from "@chakra-ui/react"
import React from "react";

export type CardVariant = 'total' | 'opened' | 'closed' | 'breached';

interface CardProps {
  variant?: CardVariant;
  number: number;
  badgeLabel: string;
  className?: string
}

const variantStyles: Record<CardVariant, {
  cardBg: string;
  badgeText: string;
  badgeBorder: string;
  badgeBg: string;
}
> = {
  total: {
    cardBg: "bg-[#F9FAFB]",
    badgeText: "text-[#344054]",
    badgeBorder: "border-[#EAECF0]",
    badgeBg: "transparent",
  },
  opened: {
    cardBg: "bg-[#FFFAEB]",
    badgeText: "text-[#B54708]",
    badgeBorder: "border-[#FEDF89]",
    badgeBg: "transparent",
  },
  closed: {
    cardBg: "bg-[#ECFDF3]",
    badgeText: "text-[#067647]",
    badgeBorder: "border-[#ABEFC6]",
    badgeBg: "transparent",
  },
  breached: {
    cardBg: "bg-[#FEF3F2]",
    badgeText: "text-[#B42318]",
    badgeBorder: "border-[#FECDCA]",
    badgeBg: "transparent",
  }
}
export const AppraisalBadge = React.forwardRef<HTMLDivElement, CardProps>(function AppraisalBadge({
  number,
  badgeLabel,
  variant = 'total',
  className
}, ref) {
  const v = variantStyles[variant];
  const base = 'cursor-pointer rounded-[8px] h-[52px] flex items-center justify-center px-3';
  const combinedClassName = [base, v.cardBg, className]
    .filter(Boolean)
    .join(' ');

  return (
    <Box ref={ref} className={combinedClassName}>
      <HStack gap={3}>
        <Heading className="text-[#101828] font-bold text-[36px]">
          {number}
        </Heading>
        <Badge variant='outline' className={`rounded-full px-3 py-1 text-[16px] font-medium border ${v.badgeBorder} ${v.badgeBg} ${v.badgeText}`}>
          {badgeLabel}
        </Badge>
      </HStack>
    </Box>
  )
})