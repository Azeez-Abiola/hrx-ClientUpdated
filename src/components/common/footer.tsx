import { Link } from "react-router-dom";
import { Box, Flex, HStack, Separator } from "@chakra-ui/react";

export const Footer = () => {
  return (
    <Box px={12} pt={8} bg="#FCFCFD" maxW="1440px" margin="auto">
      <Separator orientation="horizontal" size="md" />
      <Flex justify="space-between" className="text-gray-400" py={8}>
        <span>&copy; {new Date().getFullYear()} 1879 Tech Hub. All rights reserved.</span>

        <HStack>
          <Link to="/terms" className="hover:text-gray-700">
            Terms
          </Link>
          <Link to="/privacy" className="hover:text-gray-700">
            Privacy
          </Link>
          <Link to="/cookies" className="hover:text-gray-700">
            Cookies
          </Link>
        </HStack>
      </Flex>
    </Box>
  );
};