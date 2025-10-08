import { AbsoluteCenter, Box, Heading, Span, VStack } from '@chakra-ui/react';

export const NotFound = () => {
  return (
    <Box h='100vh' display='flex' justifyContent='center' alignItems='center'>
      <Box
        bgImage='url(/bgs/404.png)'
        bgSize='cover'
        backgroundPosition='center'
        bgRepeat='no-repeat'
        h='356px'
        w='880px'
      >
        <AbsoluteCenter>
          <VStack gap={8}>
            <Heading className='font-bold text-center' fontSize='60px'>
              We lost this page
            </Heading>
            <Span className='text-center text-gray-500'>
              The page you are looking for doesn't exist or has been moved.
            </Span>
          </VStack>
        </AbsoluteCenter>
      </Box>
    </Box>
  );
};
