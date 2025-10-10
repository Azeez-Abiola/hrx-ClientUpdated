import { Box, CloseButton, Drawer, Portal } from "@chakra-ui/react"
import { useState } from "react"
export const Drawers = () => {
    const [isOpen, setIsOpen] = useState(true)
    return (
        <><Drawer.Root open={isOpen}>
            <Portal>
                <Drawer.Backdrop bg={'#0C111D33'} />
                <Drawer.Positioner>
                    <Drawer.Content>
                        <Drawer.CloseTrigger>
                            <CloseButton onClick={() => { setIsOpen(false) }} />
                        </Drawer.CloseTrigger>
                        <form>
                            <Box bg={'white'} height={'50vh'} w={'full'} />
                        </form>
                    </Drawer.Content>
                </Drawer.Positioner>
            </Portal>
        </Drawer.Root></>
    )
}