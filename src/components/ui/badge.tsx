import React from 'react';
import { Badge as ChakraBadge } from "@chakra-ui/react";

export type BadgeVariant = 'success' | 'warning' | 'error' | 'info' | 'purple';
export type BadgeSize = 'xs' | 'sm' | 'md' | 'lg';

interface BadgeProps {
    children: React.ReactNode;
    variant?: BadgeVariant;
    size?: BadgeSize;
}

const variantStyles: Record<BadgeVariant, string> = {
    success: 'text-[#067647] border-[#ABEFC6] bg-[#ECFDF3]',
    warning: 'text-[#B54708] border-[#FEDF89] bg-[#FFFAEB]',
    error: 'text-[#B42318] border-[#FECDCA] bg-[#FEF3F2]',
    info: 'text-[#344054] border-[#EAECF0] bg-[#F9FAFB]',
    purple: 'text-[#5925DC] border-[#D9D6FE] bg-[#F4F3FF]'
}

const base = "border rounded-xl font-medium";

export const Badge = ({ children, variant = 'success', size = 'md' }: BadgeProps) => {
    const combinedClassName = [base, variantStyles[variant]]
        .filter(Boolean)
        .join(' ');

    return (
        <ChakraBadge className={combinedClassName} size={size}>
            {children}
        </ChakraBadge>
    )
}