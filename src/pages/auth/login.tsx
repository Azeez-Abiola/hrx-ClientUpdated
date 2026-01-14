import React, { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from "@tanstack/react-query";
import { LoginFormData, loginSchema } from '@/schemas';

import { Box, Center, Flex, Heading, HStack, Image, Stack, Text, VStack } from '@chakra-ui/react';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { RHFInput } from '@/components/ui/rhf-fields';
import { Checkbox } from '@/components/ui/checkbox';
import { DesktopGuard } from '@/components/common/desktop-guard';

import heroImage from '@/assets/images/login-image.png';
import patternBg from '@/assets/bgs/auth-bg.png';

import useAuthStore from '@/store/auth';
import { clearStoredCredentials, getStoredCredentials, loginUser, loginAsGuest, saveCredentials } from '@/services/auth';
import { storeUserToken, storeRefreshToken } from '@/services/cookies';
import { setAuthTokenHeader } from '@/services/http';
import { formatErrorMessage } from '@/utils/lib';

const Login: React.FC = () => {
  const isOnboarding = window.location.pathname === '/onboarding/login';
  const { loginUser: persistUser } = useAuthStore();
  const navigate = useNavigate();

  const { control, handleSubmit, setValue } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      otp: '',
      rememberMe: false,
    }
  });

  const mutation = useMutation({
    mutationFn: (data: LoginFormData) => {
      if (isOnboarding) {
        return loginAsGuest({ email: data.email, otp: data.otp });
      } else {
        return loginUser(data);
      }
    },
    onSuccess: (response, variables: LoginFormData) => {
      const remember = !!variables.rememberMe;

      if (isOnboarding) {
        navigate('/onboarding/start', { state: { email: variables.email, guest: true } });
        return;
      }

      if (response.data?.accessToken && response.data?.user) {
        persistUser(
          response.data.user,
          response.data.accessToken,
          response.data.refreshToken,
          remember
        );
        storeUserToken(response.data.accessToken, variables.rememberMe);
        storeRefreshToken(response.data.refreshToken, variables.rememberMe);
        setAuthTokenHeader(response.data.accessToken);

        if (response.data.user.role === 'admin') {
          navigate('/admin/dashboard', { state: { from: '/auth/login' } });
        } else if (response.data.user.role === 'user') {
          navigate('/user/dashboard', { state: { from: '/auth/login' } });
        }
        return;
      }

      if (remember) {
        if (variables.email && variables.password) {
          saveCredentials(variables.email, variables.password);
        } else {
          clearStoredCredentials();
        }
      } else {
        clearStoredCredentials();
      }
    },
  });

  useEffect(() => {
    const storedCredentials = getStoredCredentials();
    if (storedCredentials) {
      setValue('email', storedCredentials.email, { shouldValidate: true });
      setValue('password', storedCredentials.password, { shouldValidate: true });
      setValue('rememberMe', true);
    }
  }, [setValue]);

  return (
    <DesktopGuard shouldCheck={isOnboarding}>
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
            pointerEvents='none'
          />
          <Flex justifyContent='center' alignItems='center'>
            <Box w={'360px'} h='full'>
              <VStack mb={4} gap={4}>
                <Image src='/logo.svg' alt='logo' w='50px' />
                <Heading className='text-[#101828] text-[30px] font-bold mt-4'>
                  Welcome {`${isOnboarding ? 'to UACN' : 'Back'}`}
                </Heading>
                <Text color='#475467' className='text-center'>
                  {isOnboarding ?
                    'Log in with your email and the unique code sent to your email.' :
                    'Please enter your details.'
                  }
                </Text>
              </VStack>

              <form onSubmit={handleSubmit((data) => mutation.mutate(data))}>
                <Stack gap={5}>
                  {mutation.error && (
                    <Alert status="error" title="Verification error!" p={2}>
                      {formatErrorMessage(mutation.error)}
                    </Alert>
                  )}
                  <RHFInput
                    type='email'
                    control={control}
                    label='Email'
                    placeholder='Enter your email'
                    orientation='vertical'
                    name='email'
                  />
                  <RHFInput
                    type='password'
                    control={control}
                    label={isOnboarding ? 'Unique Code' : 'Password'}
                    placeholder='••••••••'
                    orientation='vertical'
                    name={isOnboarding ? 'otp' : 'password'}
                  />

                  {!isOnboarding && (

                    <HStack justify='space-between' py={2}>
                      <Controller
                        control={control}
                        name="rememberMe"
                        render={({ field }) => (
                          <HStack gap={2}>
                            <Checkbox
                              rounded={4}
                              borderWidth={1}
                              borderColor="gray.450"
                              checked={!!field.value}
                              onCheckedChange={(checked) => field.onChange(checked as unknown as boolean)}
                              colorPalette='purple'
                              css={{
                                '& [data-part="control"]': {
                                  width: '16px',
                                  height: '16px',
                                  borderRadius: '4px',
                                }
                              }}
                            />
                            <Text color="gray.700" className="text-sm font-medium">
                              Remember for 30 days
                            </Text>
                          </HStack>
                        )}
                      />
                      <Link
                        to='/auth/forgot-password'
                        className='text-[#6941C6] font-bold decoration-none text-[14px]'
                        onMouseEnter={(e) => (e.currentTarget.style.textDecoration = 'underline')}
                        onMouseLeave={(e) => (e.currentTarget.style.textDecoration = 'none')}
                      >
                        Forgot Password
                      </Link>
                    </HStack>
                  )}

                  <Button
                    type='submit'
                    fullWidth={true}
                    children={isOnboarding ? 'Start Onboarding' : 'Sign in'}
                    disabled={mutation.isPending}
                    loading={mutation.isPending}
                  />
                </Stack>
              </form>

              <Center className='absolute bottom-8'>
                <span className='text-[#667085]'>&copy; {new Date().getFullYear()} 1879 Tech Hub. All rights reserved.</span>
              </Center>
            </Box>
          </Flex>
        </Box>
      </Flex>
    </DesktopGuard>
  );
};

export default Login;