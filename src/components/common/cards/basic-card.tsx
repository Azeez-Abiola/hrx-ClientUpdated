import { Box, Flex, Image, Text } from "@chakra-ui/react"
import { BsThreeDotsVertical } from "react-icons/bs"
import { Button } from "@/components/ui/button"

interface CardProps {
  icon: string
  title: string
  number: number
  users?: string[]
  button?: boolean
}

interface BasicCardProps {
  cardData: CardProps[]
}

const BasicCard = ({ cardData }: BasicCardProps) => {
  return (
    <Flex bg="white" p={6} gap={6}>
      {cardData.map((card, index) => {
        const displayUsers = card.users?.slice(0, 5) || []
        const extraCount = (card.users?.length || 0) - 5

        return (
          <Box
            key={index}
            w="311px"
            h="188px"
            bg="white"
            boxShadow="xs"
            borderRadius="12px"
            gap="20px"
            p="24px"
          >
            <Flex justify="space-between" align="center" mb={2}>
              <Image src={card.icon} boxSize="40px" />
              <BsThreeDotsVertical color="black" />
            </Flex>

            <Text mt={4} fontSize="sm" color="gray.600">
              {card.title}
            </Text>

            {card.users ? (
              <Flex align="center" mt={2} gap={4}>
                <Text fontSize="4xl" fontWeight="bold" color="black">
                  {card.number}
                </Text>
                <Flex>
                  {displayUsers.map((user, i) => (
                    <Box
                      key={i}
                      boxSize="32px"
                      borderRadius="full"
                      overflow="hidden"
                      border="2px solid white"
                      ml={i === 0 ? "0" : "-10px"}
                    >
                      <Image src={user} alt={`User ${i + 1}`} />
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
            ) : card.button ? (
              <Flex justify="space-between" align="center" mt={2}>
                <Text fontSize="4xl" fontWeight="bold" color="black">
                  {card.number}
                </Text>
                <Button
                  variant="secondary"
                  size="sm"
                  className="w-[6.75rem] rounded-lg"
                >
                  Create New
                </Button>
              </Flex>
            ) : (
              <Text mt={2} fontSize="4xl" fontWeight="bold" color="black">
                {card.number}
              </Text>
            )}
          </Box>
        )
      })}
    </Flex>
  )
}

export default BasicCard
