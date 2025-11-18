import React, { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Controller, useForm } from 'react-hook-form';
import { useMutation } from "@tanstack/react-query";
import { Box, Center, Flex, Heading, HStack, Image, Stack, Text, VStack } from '@chakra-ui/react';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { RHFInput } from '@/components/ui/rhf-fields';
import { zodResolver } from '@hookform/resolvers/zod';
import { LoginFormData, loginSchema } from '@/schemas';
import heroImage from '@/assets/images/login-image.png';
import logo from '@/assets/images/logo.svg';
import patternBg from '@/assets/bgs/auth-bg.png';
import useAuthStore, { isGuest } from '@/store/auth';
import { clearStoredCredentials, getStoredCredentials, loginUser, saveCredentials } from '@/services/auth';
import { storeUserToken, storeRefreshToken } from '@/services/cookies';
import { setAuthTokenHeader } from '@/services/http';
import { formatErrorMessage } from '@/utils/lib';
import { Checkbox } from '@/components/ui/checkbox';

const Login: React.FC = () => {
  const { loginUser: persistUser } = useAuthStore();
  const navigate = useNavigate();

  const { control, formState, register, handleSubmit, setValue } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema) as any,
  });

  const mutation = useMutation({
    mutationFn: (data: LoginFormData) => (loginUser(data)),
    onSuccess: (response, variables: LoginFormData) => {
      if (variables.rememberMe) {
        saveCredentials(variables.email, variables.password);
      } else {
        clearStoredCredentials();
      };

      if (response.data?.accessToken) {
        persistUser(
          response.data.user,
          response.data.accessToken,
          response.data.refreshToken,
          variables.rememberMe
        );
        storeUserToken(response.data.accessToken, variables.rememberMe);
        storeRefreshToken(response.data.refreshToken, variables.rememberMe);
        setAuthTokenHeader(response.data.accessToken);
        navigate('/user/dashboard', { state: { from: '/auth/login' } });
      } else {
        navigate('/onboarding', {
          state: { email: variables.email }
        });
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
    <>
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
              <VStack mb={6} gap={4}>
                <Image src={logo} />
                <Heading className='text-[#101828] text-[30px] font-bold mt-4'>
                  Welcome {`${isGuest() ? 'to UACN' : 'Back'}`}
                </Heading>
                <Text color='#475467'>
                  {isGuest() ?
                    'Log in with your email and the unique code sent to your email.' :
                    'Welcome back! Please enter your details.'
                  }
                </Text>
              </VStack>

              <form onSubmit={handleSubmit((data) => mutation.mutate(data))} >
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
                    {...register('email')}
                  />
                  <RHFInput
                    type='password'
                    control={control}
                    label={isGuest() ? 'Unique Code' : 'Password'}
                    placeholder='••••••••'
                    orientation='vertical'
                    {...register('password')}
                  />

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
                            checked={field.value}
                            onCheckedChange={({ checked }) => field.onChange(checked)}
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
                  <Button
                    type='submit'
                    fullWidth={true}
                    children={isGuest() ? 'Start Onboarding' : 'Sign in'}
                    disabled={!formState.isValid || mutation.isPending}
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
    </>
  );
};

export default Login;