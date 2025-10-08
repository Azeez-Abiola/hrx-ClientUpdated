import { useNavigate, Link } from 'react-router';
import { useForm } from 'react-hook-form';
import { Box, Checkbox, Flex, Heading, HStack, Image, Stack, Text, VStack } from '@chakra-ui/react';
import { Button } from '@/components/ui/button';
import { RHFInput } from '@/components/ui/rhf-fields';
import { zodResolver } from '@hookform/resolvers/zod';
import { LoginFormData, loginSchema } from '@/schemas';

import heroImage from '@/assets/images/login-image.png';
import logo from '@/assets/images/logo.svg';
import patternBg from '@/assets/bgs/auth-bg.png';

const Login = () => {
  const { control, register, handleSubmit, watch, reset } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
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
            <VStack mb={6}>
              <Image src={logo} />
              <Heading color='black'>Welcome Back</Heading>
              <Text color={'gray.700'}>Welcome back! Please enter your details.</Text>
            </VStack>

            <Stack gap={5}>
              <RHFInput
                name='email'
                type='email'
                control={control}
                label='Email'
                placeholder='Enter your email'
              />
              <RHFInput
                name='password'
                type='password'
                control={control}
                label='Password'
                placeholder='••••••••'
              />

              <HStack justify='space-between'>
                <Checkbox.Root colorPalette={'purple'}>
                  <Checkbox.HiddenInput />
                  <Checkbox.Control w={'16px'} h={'16px'} rounded={'4px'} />
                  <Checkbox.Label color={'gray.700'}>Remember for 30 days</Checkbox.Label>
                </Checkbox.Root>

                <Link
                  to='/auth/forgot-password'
                  style={{
                    fontSize: '14px',
                    color: '#6941C6',
                    fontWeight: 'bold',
                    textDecoration: 'none',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.textDecoration = 'underline')}
                  onMouseLeave={(e) => (e.currentTarget.style.textDecoration = 'none')}
                >
                  Forgot Password
                </Link>
              </HStack>
              <Button
                fullWidth={true}
                onClick={() => navigate('/admin/dashboard')}
                children={'Sign in'}
              />
            </Stack>
          </Box>
        </Flex>
      </Box>
    </Flex>
  );
};

export default Login;
