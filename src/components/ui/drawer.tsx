import React from "react"
import { Box, Drawer, Portal } from "@chakra-ui/react"
import { CloseButton } from "./close-button";

type DrawerProps = {
    trigger?: React.ReactNode
    component: React.ReactNode;
    open?: boolean
    onClose?: () => void
    onOpenChange?: (open: boolean) => void
}
export const SideDrawer: React.FC<DrawerProps> = ({ trigger, component, open, onOpenChange, onClose }) => {

    return (
        <Drawer.Root size={'lg'} open={open} onOpenChange={(e) => onOpenChange?.(e.open)}>
            <Drawer.Trigger asChild>{trigger}</Drawer.Trigger>
            <Portal>
                <Drawer.Backdrop bg={'#0C111D33'} />
                <Drawer.Positioner>
                    <Drawer.Content bg={'white'} p={3} overflow={'scroll'} roundedTopLeft='xl'>
                        <Drawer.CloseTrigger position='absolute' right={6} top={6} onClick={onClose} asChild>
                            <CloseButton size='lg' />
                        </Drawer.CloseTrigger>
                        <Box mt={0}>{component}</Box>
                    </Drawer.Content>
                </Drawer.Positioner>
            </Portal>
        </Drawer.Root>
    )
}