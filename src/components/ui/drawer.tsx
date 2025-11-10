import React, { useEffect, useState } from "react"
import { Box, Drawer, Portal } from "@chakra-ui/react"
import { CloseButton } from "./close-button";

interface DrawerProps {
    component: React.ReactNode;
    isOpen?: boolean
    onClose?: () => void
}
export const SideDrawer: React.FC<DrawerProps> = ({ component, isOpen, onClose }) => {
    const [Open, setIsOpen] = useState(false)

    useEffect(() => {
        if (isOpen) {
            setIsOpen(isOpen)
        }
        else {
            setIsOpen(false)
        }
    }, [isOpen]);

    return (
        <Drawer.Root size={'md'} open={Open}>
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