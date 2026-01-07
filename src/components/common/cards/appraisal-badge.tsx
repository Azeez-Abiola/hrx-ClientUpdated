import { Badge, BadgeVariant } from "@/components/ui/badge";
import { Box, Heading, HStack } from "@chakra-ui/react";
import React from "react";

export type CardVariant = 'total' | 'opened' | 'closed' | 'breached';

interface CardProps {
  variant?: CardVariant;
  number: number;
  badgeLabel: string;
  className?: string
}

const badgeVariantMap: Record<CardVariant, BadgeVariant> = {
  total: 'info',
  opened: 'warning',
  closed: 'success',
  breached: 'error'
};

const cardBgMap: Record<CardVariant, string> = {
  total: "bg-[#F9FAFB]",
  opened: "bg-[#FFFAEB]",
  closed: "bg-[#ECFDF3]",
  breached: "bg-[#FEF3F2]",
};

export const AppraisalBadge = React.forwardRef<HTMLDivElement, CardProps>(function AppraisalBadge({
  number,
  badgeLabel,
  variant = 'total',
  className
}, ref) {
  const cardBg = cardBgMap[variant];
  const badgeVariant = badgeVariantMap[variant];

  const base = 'cursor-pointer rounded-[8px] h-[52px] flex items-center justify-center px-3';
  const combinedClassName = [base, cardBg, className]
    .filter(Boolean)
    .join(' ');

  return (
    <Box ref={ref} className={combinedClassName}>
      <HStack gap={3}>
        <Heading className="text-[#101828] font-bold text-[36px]">
          {number}
        </Heading>
        <Badge variant={badgeVariant}>
          {badgeLabel}
        </Badge>
      </HStack>
    </Box>
  )
})