import { Box, CloseButton, Drawer, Portal } from "@chakra-ui/react"
import React, { useState } from "react"

interface DrawerProps {
    component: React.ReactNode;
    isOpen?: boolean
    onClose?: () => void
}
export const Drawers = ({ component }: DrawerProps) => {
    const [isOpen, setIsOpen] = useState(true)
    return (
        <><Drawer.Root size={'md'} open={isOpen}>
            <Portal>
                <Drawer.Backdrop bg={'#0C111D33'} />
                <Drawer.Positioner>
                    <Drawer.Content p={2} overflow={'scroll'}>
                        <Drawer.CloseTrigger>
                            <CloseButton bg={'#F9FAFB'} variant='outline' size='sm' color={'#98A2B3'} onClick={() => { setIsOpen(false) }} />
                        </Drawer.CloseTrigger>
                        <Box mt={0}>{component}</Box>
                    </Drawer.Content>
                </Drawer.Positioner>
            </Portal>
        </Drawer.Root></>
    )
}