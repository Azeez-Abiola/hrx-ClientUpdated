import { Badge, Box, Flex, HStack, Image, Stack, Text } from '@chakra-ui/react';
import { Button, MoreButton } from '@/components/ui/button';
import { UserAvatars } from '@/components/collection/user-avatars';

interface CardProps {
  icon: string;
  title: string;
  number: number | string;
  users?: string[];
  button?: boolean;
  badge?: boolean;
  menu?: boolean;
}

interface MetricCardProps {
  cardData: CardProps[];
}

const MetricCard = ({ cardData }: MetricCardProps) => {
  return (
    <Flex w={'full'} gap={4} justify='center'>
      {cardData.map((card, index) => {
        return (
          <Box
            key={index}
            w='311px'
            bg='white'
            boxShadow='xs'
            borderRadius='12px'
            p='24px'
            position='relative'
          >
            <Stack gap={4}>
              <HStack justify='space-between' align='center'>
                <Image src={card.icon} boxSize='48px' />
                {card.menu && <MoreButton bg='transparent' />}
              </HStack>

              <Text fontSize='sm' fontWeight='medium' color='gray.600'>
                {card.title}
              </Text>

              <HStack align='center' justify={card.button ? 'space-between' : 'start'} gap={4}>
                <Text fontSize='4xl' fontWeight='bold' color='black'>
                  {card.number}
                </Text>

                {card.users && <UserAvatars users={card.users} />}

                {card.button && <Button variant='outline'>Create New</Button>}

                {card.badge && <Badge />}
              </HStack>
            </Stack>
          </Box>
        );
      })}
    </Flex>
  );
};

export default MetricCard;
