import { Box, Button, Flex, Image, Text } from "@chakra-ui/react";
import { BsThreeDotsVertical } from "react-icons/bs";

const BasicCard = () => {
  const displayUsers = users.slice(0, 5);
  const extraCount = users.length - 5;

  return (
    <Flex bg="white" p={6} gap={6}>
      <Box
        w="311px"
        h="188px"
        bg="white"
        boxShadow="xs"
        borderRadius="md"
        p={4}
      >
        <Flex justify="space-between" align="center" mb={2}>
          <Image src="/icons/complatedinterviewicon.png" boxSize="40px" />
          <BsThreeDotsVertical color="black" />
        </Flex>
        <Text mt={4} fontSize="sm" color="gray.600">
          Completed Interviews
        </Text>
        <Text mt={2} fontSize="4xl" fontWeight="bold" color="black">
          18
        </Text>
      </Box>

      <Box
        w="311px"
        h="188px"
        bg="white"
        boxShadow="xs"
        borderRadius="md"
        p={4}
      >
        <Flex justify="space-between" align="center" mb={2}>
          <Image src="/icons/candidateassesmentsicon.png" boxSize="40px" />
          <BsThreeDotsVertical color="black" />
        </Flex>
        <Text mt={4} fontSize="sm" color="gray.600">
          Candidate Assessments
        </Text>
        <Flex justify="space-between" align="center" mt={2}>
          <Text fontSize="4xl" fontWeight="bold" color="black">
            12
          </Text>
          <Button
            borderWidth="1px"
            borderColor="gray.200"
            w="6.75rem"
            borderRadius="lg"
          >
            Create New
          </Button>
        </Flex>
      </Box>

      <Box
        w="311px"
        h="188px"
        bg="white"
        boxShadow="xs"
        borderRadius="md"
        p={4}
      >
        <Flex justify="space-between" align="center" mb={2}>
          <Image src="/icons/topsourceapplicantsicon.png" boxSize="40px" />
          <BsThreeDotsVertical color="black" />
        </Flex>
        <Text mt={4} fontSize="sm" color="gray.600">
          Top Source of Applicants
        </Text>
        <Text mt={2} fontSize="4xl" fontWeight="bold" color="black">
          8
        </Text>
      </Box>

      <Box
        w="311px"
        h="188px"
        bg="white"
        boxShadow="xs"
        borderRadius="md"
        p={4}
      >
        <Flex justify="space-between" align="center" mb={2}>
          <Image src="/icons/recentusericon.png" boxSize="40px" />
          <BsThreeDotsVertical color="black" />
        </Flex>
        <Text mt={4} fontSize="sm" color="gray.600">
          Recent Hires
        </Text>
        <Flex align="center" mt={2} gap={4}>
          <Text fontSize="4xl" fontWeight="bold" color="black">
            10
          </Text>

          <Flex>
            {displayUsers.map((user, index) => (
              <Box
                key={index}
                boxSize="32px"
                borderRadius="full"
                overflow="hidden"
                border="2px solid white"
                ml={index === 0 ? "0" : "-10px"}
              >
                <Image
                  src={user}
                  alt={`User ${index + 1}`}
                  boxSize="100%"
                  objectFit="cover"
                />
              </Box>
            ))}

            {extraCount > 0 && (
              <Flex
                align="center"
                justify="center"
                boxSize="32px"
                bg="gray.200"
                color="gray.700"
                fontSize="xs"
                fontWeight="medium"
                borderRadius="full"
                border="2px solid white"
                ml="-10px"
              >
                +{extraCount}
              </Flex>
            )}
          </Flex>
        </Flex>
      </Box>
    </Flex>
  );
};

export default BasicCard;

const users = [
  "/images/admin.png",
  "/images/anthony.png",
  "/images/boss.png",
  "/images/debira.png",
  "/images/jerry.png",
  "/images/micheal.png",
  "/images/moshoud.png",
  "/images/saturday.png",
  "/images/taiwo.png",
  "/images/temara.png",
  "/images/teni.png",
];
