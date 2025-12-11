import { Dialog } from "@chakra-ui/react"
import { Button, type ButtonVariant } from "./button";
import React from "react";

type ModalProps = {
  className?: string;
  triggerVariant?: ButtonVariant
  triggerContent?: string
  triggerIcon?: React.ReactElement
  modalContent: React.ReactNode
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  size?: "sm" | "md" | "lg" | "xl";
  placement?: "bottom" | "top" | "center"
}

export const Modal = ({
  className,
  triggerVariant = 'primary',
  triggerContent,
  triggerIcon,
  modalContent,
  open,
  onOpenChange,
  size = 'lg',
  placement = 'center'
}: ModalProps) => {
  const base = 'bg-white rounded-[12px] shadow-xs'
  return (
    <Dialog.Root size={size} open={open} onOpenChange={(e) => onOpenChange?.(e.open)} placement={placement}>
      <Dialog.Trigger asChild>
        <Button variant={triggerVariant} icon={triggerIcon}>
          {triggerContent}
        </Button>
      </Dialog.Trigger>
      <Dialog.Backdrop />
      <Dialog.Positioner>
        <Dialog.Content className={`${base} ${className ?? ''}`}>
          {modalContent}
        </Dialog.Content>
      </Dialog.Positioner>
    </Dialog.Root>
  )
}