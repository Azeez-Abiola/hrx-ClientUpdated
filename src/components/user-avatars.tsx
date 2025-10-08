import { Box, Flex, Image } from '@chakra-ui/react';

interface UserAvatarsProps {
  users: string[];
  maxVisible?: number;
  size?: string;
}

export const UserAvatars = ({ users, maxVisible = 5, size = '32px' }: UserAvatarsProps) => {
  const displayUsers = users.slice(0, maxVisible);
  const extraCount = users.length - maxVisible;

  return (
    <Flex>
      {displayUsers.map((user, i) => (
        <Box
          key={i}
          boxSize={size}
          borderRadius='full'
          overflow='hidden'
          border='2px solid white'
          ml={i === 0 ? '0' : '-10px'}
        >
          <Image src={user} alt={`User ${i + 1}`} />
        </Box>
      ))}

      {extraCount > 0 && (
        <Flex
          align='center'
          justify='center'
          boxSize={size}
          bg='gray.200'
          color='gray.700'
          fontSize='xs'
          fontWeight='medium'
          borderRadius='full'
          border='2px solid white'
          ml='-10px'
        >
          +{extraCount}
        </Flex>
      )}
    </Flex>
  );
};
