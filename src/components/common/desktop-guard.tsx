import React from "react";
import { Box, Heading, Text, VStack, useMediaQuery } from "@chakra-ui/react";
import { LiaLaptopSolid } from "react-icons/lia";

interface DesktopGuardProps {
    children: React.ReactNode;
    shouldCheck?: boolean;
}

export const DesktopGuard: React.FC<DesktopGuardProps> = ({ children, shouldCheck = true }) => {
    const [isDesktop] = useMediaQuery(["(min-width: 1024px)"], { ssr: false, fallback: [false] });

    if (shouldCheck && !isDesktop) {
        return (
            <Box
                minH="100vh"
                bg="white"
                display="flex"
                alignItems="center"
                justifyContent="center"
                px={6}
                textAlign="center"
            >
                <VStack gap={4}>
                    <LiaLaptopSolid size={60} />
                    <Heading fontSize="24px" color="#101828">
                        Please use a laptop
                    </Heading>
                    <Text color="#475467" maxW="420px">
                        The onboarding process must be completed on a laptop or desktop
                        device. Please switch to a larger screen to continue.
                    </Text>
                </VStack>
            </Box>
        );
    }

    return <>{children}</>;
};