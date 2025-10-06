import { Badge, Box, Flex, HStack, Image, Stack, Text } from "@chakra-ui/react";
import { Button, MoreButton } from "@/components/ui/button";

interface CardProps {
  icon: string;
  title: string;
  number: number;
  users?: string[];
  button?: boolean;
  badge?: boolean;
}

interface MetricCardProps {
  cardData: CardProps[];
}

const MetricCard = ({ cardData }: MetricCardProps) => {
  return (
    <Flex w={'full'} gap={4}>
      {cardData.map((card, index) => {
        const displayUsers = card.users?.slice(0, 5) || [];
        const extraCount = (card.users?.length || 0) - 5;

        return (
          <Box key={index} w="311px" bg="white" boxShadow="xs" borderRadius="12px" p="24px" position="relative">
            <Stack gap={4}>
              <HStack justify="space-between" align="center">
                <Image src={card.icon} boxSize="48px" />
                <MoreButton bg="transparent" />
              </HStack>

              <Text fontSize="sm" fontWeight="medium" color="gray.600">
                {card.title}
              </Text>

              <HStack align="center" justify={card.button ? "space-between" : "start"} gap={4}>
                <Text fontSize="4xl" fontWeight="bold" color="black">
                  {card.number}
                </Text>

                {card.users && (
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
                )}

                {card.button && (
                  <Button variant="outline">Create New</Button>
                )}

                {card.badge && (
                  <Badge />
                )}

              </HStack>
            </Stack>
          </Box>
        );
      })}
    </Flex>
  );
};

export default MetricCard;