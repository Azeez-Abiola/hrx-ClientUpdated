import { Box, Button, Flex, Image, Text } from "@chakra-ui/react"
import { BsThreeDotsVertical } from "react-icons/bs"

interface CardItemProps {
  icon: string
  title: string
  count: number
  buttonText?: string
  avatars?: string[]
}

export const CardItem = ({ icon, title, count, buttonText, avatars }: CardItemProps) => {
  const displayUsers = avatars?.slice(0, 5) || []
  const extraCount = avatars ? avatars.length - 5 : 0

  return (
    <Box
      w="311px"
      h="188px"
      bg="white"
      boxShadow="xs"
      borderRadius="md"
      p={4}
    >
     <Flex justify="space-between" align="center" mb={2}>
        < Image src={icon} boxSize="40px" alt={title} />
        <BsThreeDotsVertical color="black" />
      </Flex>

      <Text mt={4} fontSize="sm" color="gray.600">
        {title}
      </Text>

      <Flex justify="space-between" align="center" mt={2}>
        <Text fontSize="4xl" fontWeight="bold" color="black">
          {count}
        </Text>

        {buttonText && (
          <Button
           borderWidth="1px"
            borderColor="gray.200"
            w="6.75rem"
            borderRadius="lg"
          >
            {buttonText}
          </Button>
        )}

        {!buttonText && avatars && (
          <Flex ml={2}>
            {displayUsers.map((user, index) => (
              <Box
                key={index}
                boxSize="32px"
                borderRadius="full"
                overflow="hidden"
                border="2px solid white"
                ml={index === 0 ? "0" : "-10px"}
              >
                <Image src={user} alt={`User ${index + 1}`} />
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
        )}
      </Flex>
    </Box>
  )
}
