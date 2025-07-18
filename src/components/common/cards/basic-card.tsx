import { Box, Button, Flex, Image, Text, } from '@chakra-ui/react';
import { BsThreeDotsVertical } from "react-icons/bs";
import icon1 from "@/assets/icon1.png"
import icon2 from "@/assets/icon2.png"
import icon3 from "@/assets/Icon3.png"
import icon4 from "@/assets/Icon4.png"

const BasicCard = () => {
  return (
    <Flex bg="white" p={6} gap={6}>
      <Box w="311px" h="188px" bg="white" boxShadow="xs" borderRadius="md" p={4}>
        <Flex justify="space-between" align="center" mb={2}>
          <Image src={icon1} boxSize="40px" />
          <BsThreeDotsVertical color='black'/>
        </Flex>
        <Text mt={4} fontSize="sm" color="gray.600">
          Completed Interviews
        </Text>
        <Text mt={2} fontSize="4xl" fontWeight="bold" color="black">
          18
        </Text>
      </Box>

      <Box w="311px" h="188px" bg="white" boxShadow="xs" borderRadius="md" p={4}>
        <Flex justify="space-between" align="center" mb={2}>
          <Image src={icon2} boxSize="40px" />
          <BsThreeDotsVertical color='black'/>
        </Flex>
        <Text mt={4} fontSize="sm" color="gray.600">
          Candidate Assessments
        </Text>
        <Flex justify="space-between" align="center" mt={2}>
          <Text fontSize="4xl" fontWeight="bold" color="black">
            12
          </Text>
          <Button  borderWidth="1px" borderColor="gray.200" w="6.75rem" borderRadius="lg">
            Create New
          </Button>
        </Flex>
      </Box>

      <Box w="311px" h="188px" bg="white" boxShadow="xs" borderRadius="md" p={4}>
        <Flex justify="space-between" align="center" mb={2}>
          <Image src={icon3} boxSize="40px" />
          <BsThreeDotsVertical color='black'/>
        </Flex>
        <Text mt={4} fontSize="sm" color="gray.600">
          Completed Interviews
        </Text>
        <Text mt={2} fontSize="4xl" fontWeight="bold" color="black">
          8
        </Text>
      </Box>

       <Box w="311px" h="188px" bg="white" boxShadow="xs" borderRadius="md" p={4}>
        <Flex justify="space-between" align="center" mb={2}>
          <Image src={icon4} boxSize="40px" />
          <BsThreeDotsVertical color='black'/>
        </Flex>
        <Text mt={4} fontSize="sm" color="gray.600">
          Recent Hires
        </Text>
        <Flex justify="space-between" align="center" mt={2}>
          <Text fontSize="4xl" fontWeight="bold" color="black">
            10
          </Text>
        </Flex>
      </Box>
    </Flex>
  )
}

export default BasicCard;