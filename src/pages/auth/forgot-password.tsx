import { useNavigate } from 'react-router';
import { useForm } from 'react-hook-form';
import { Flex, Image, Box, Heading, VStack, Text, Stack } from '@chakra-ui/react';
import { Button } from '@/components/ui/button';
import { zodResolver } from '@hookform/resolvers/zod';

import heroImage from '@/assets/images/login-image.png';
import patternBg from '@/assets/bgs/auth-bg.png';
import logo from '@/assets/images/logo.svg';
import { RHFInput } from '@/components/ui/rhf-fields';
import { ForgotPasswordFormData, forgotPasswordSchema } from '@/schemas';

const ForgotPassword = () => {
  const { control } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const navigate = useNavigate();
  return (
    <Flex className='relative' align='center'>
      <Image src={heroImage} alt='login image' w='50%' h='100vh' />
      <Box w='50vw' bg='white'>
        <Box
          bgImage={`url(${patternBg})`}
          bgRepeat='no-repeat'
          w='768px'
          h='500px'
          position='absolute'
          top={0}
          right={0}
        />
        <Flex justifyContent='center' alignItems='center'>
          <Box w={'360px'} h='full'>
            <VStack mb={3}>
              <Image src={logo} />
              <Heading className='text-[#101828] text-[30px] font-bold mt-4'>Reset Password</Heading>
              <Text color='#475467'>Enter your email to reset your password</Text>
            </VStack>

            <Stack gap={4} mt={6}>
              <RHFInput
                orientation='vertical'
                name='email'
                type='email'
                control={control}
                label='Email'
                placeholder='Enter your email'
              />
              <Button
                variant='primary'
                fullWidth
                onClick={() => navigate('/admin/dashboard')}
                children={'Submit'}
              />
            </Stack>
          </Box>
        </Flex>
      </Box>
    </Flex>
  );
};

export default ForgotPassword;