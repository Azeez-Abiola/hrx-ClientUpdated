import { Link } from 'react-router-dom';
import { Box, Flex, HStack } from '@chakra-ui/react';
import { Divider } from '../ui/divider';

export const Copyright = () => (
  <span className='text-[#667085]'>&copy; {new Date().getFullYear()} 1879 Tech Hub. All rights reserved.</span>
);

const Footer = () => {
  return (
    <Box px={12} bg='#FCFCFD' maxW='1440px' margin='auto'>
      <Divider />
      <Flex justify='space-between' pb={8}>
        <Copyright />
        <HStack>
          <Link to='/terms' className='hover:text-gray-700 text-[#667085]'>
            Terms
          </Link>
          <Link to='/privacy' className='hover:text-gray-700 text-[#667085]'>
            Privacy
          </Link>
          <Link to='/cookies' className='hover:text-gray-700 text-[#667085]'>
            Cookies
          </Link>
        </HStack>
      </Flex>
    </Box>
  );
};

export default Footer;