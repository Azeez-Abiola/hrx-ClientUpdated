import { Box, CloseButton, Drawer, Portal } from "@chakra-ui/react"
import React, { useEffect, useState } from "react"

interface DrawerProps {
    component: React.ReactNode;
    isOpen?: boolean
    onclose?: () => void
}
export const Drawers: React.FC<DrawerProps> = ({ component, isOpen, onclose }) => {
    const [Open, setIsOpen] = useState(false)

    useEffect(() => {
        if (isOpen) {
            setIsOpen(isOpen)
        }
        else {
            setIsOpen(false)
        }
    }, [isOpen])
    return (
        <><Drawer.Root size={'md'} open={Open}>
            <Portal>
                <Drawer.Backdrop bg={'#0C111D33'} />
                <Drawer.Positioner>
                    <Drawer.Content bg={'white'} p={2} overflow={'scroll'}>
                        <Drawer.CloseTrigger onClick={onclose}>
                            <CloseButton bg={'#F9FAFB'} variant='outline' size='sm' color={'#98A2B3'} onClick={onclose} />
                        </Drawer.CloseTrigger>
                        <Box mt={0}>{component}</Box>
                    </Drawer.Content>
                </Drawer.Positioner>
            </Portal>
        </Drawer.Root></>
    )
}