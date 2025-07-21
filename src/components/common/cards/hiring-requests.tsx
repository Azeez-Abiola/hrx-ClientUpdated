// import { Button } from "@/components/ui/button";
import {
  Badge,
  Box,
  Flex,
  HStack,
  Input,
  Text,
  InputGroup,
  Image,
  Button,
} from "@chakra-ui/react";

const HiringRequests = () => {
  return (
    <Flex
      justify="space-between"
      align="center"
      wrap="wrap"
      p={4}
      mt={3}
      // bg="white"
      gap={4}
    >
      <Box>
        <HStack align="center" p={2}>
          <Text fontSize="lg" fontWeight="bold" color="black">
            Hiring Requests
          </Text>
          <Badge colorScheme="gray">12</Badge>
        </HStack>
        <Text fontSize="sm" color="gray.600" mt={1}>
          List of all requested applications sent in
        </Text>
      </Box>

      <HStack p={3}>
        <InputGroup >
          <Input placeholder="Search" w="270px" h="44px"/>
        </InputGroup>

        <Button variant="outline">
          <Image src="/icons/downloadicon.svg"/>
          Download CSV
        </Button>

        <Button variant="solid">
          Create Application
        </Button>
      </HStack>
    </Flex>
  );
};

export default HiringRequests;
