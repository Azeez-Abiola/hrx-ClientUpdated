import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Flex, HStack, Box, Text, createListCollection, Stack, InputGroup, Switch, Input } from "@chakra-ui/react";
import { PageTitle } from "@/components/common/page-title";
import { Button } from "@/components/ui/button";
import { Divider } from '@/components/ui/divider';
import { RHFInput, RHFSelect } from '@/components/ui/rhf-fields';

const SecuritySettings = () => {
  const { control } = useForm();
  const navigate = useNavigate();

  return (
    <>
      <Flex justify='space-between' align='center' className='mb-5'>
        <PageTitle title='Security Settings' subText='Set and edit employee passwords' fontSize='18px' />
        <HStack gap={3}>
          <Button variant='outline' onClick={() => navigate(-1)}>Cancel</Button>
          <Button>Edit Details</Button>
        </HStack>
      </Flex>

      <Box>
        <Divider />

        <HStack justify='space-between' py={5}>
          <Text className='text-dark font-medium text-sm'>Account Role</Text>
          <RHFSelect readOnly collection={roles} name='role' control={control} placeholder='Admin Access' width='500px' />
        </HStack>

        <Divider />

        <HStack justify='space-between' py={5}>
          <Text className='text-dark font-medium text-sm'>Password</Text>
          <Stack gap={4}>
            <RHFInput control={control} type='password' placeholder='******' label='Current password' name='password' orientation='vertical' width='500px' readOnly />
            <div>
              <RHFInput control={control} type='password' placeholder='******' label='New Password' name='password' orientation='vertical' width='500px' readOnly />
              <span className='text-gray-600 text-sm'>Your new password must be more than 8 characters.</span>
            </div>
            <RHFInput control={control} type='password' placeholder='******' label='Confirm new password' name='password' orientation='vertical' width='500px' readOnly />
          </Stack>
        </HStack>

        <Divider />

        <HStack justify='space-between' py={5}>
          <Text className='text-dark font-medium text-sm'>Two-Factor Authentication</Text>
          <InputGroup
            className='bg-[#F9FAFB] border border-color[#D0D5DD] h-[3rem] rounded-[8px] px-3'
            endElement={
              <Switch.Root colorPalette='purple' size='lg'>
                <Switch.HiddenInput />
                <Switch.Control />
              </Switch.Root>
            }
            w='500px'
          >
            <Input name='2fa' readOnly placeholder='Active' />
          </InputGroup>
        </HStack>

        <Divider />

        <HStack justify='space-between' py={5}>
          <Text className='text-dark font-medium text-sm'>Login Notifications</Text>
          <Stack>
            <InputGroup
              className='bg-[#F9FAFB] border border-color[#D0D5DD] h-[3rem] rounded-[8px] px-3'
              endElement={
                <Switch.Root colorPalette='purple' size='lg'>
                  <Switch.HiddenInput />
                  <Switch.Control />
                </Switch.Root>
              }
              w='500px'
            >
              <Input name='notifications' readOnly placeholder='Email Notifications' />
            </InputGroup>
            <InputGroup
              className='bg-[#F9FAFB] border border-color[#D0D5DD] h-[3rem] rounded-[8px] px-3'
              endElement={
                <Switch.Root colorPalette='purple' size='lg'>
                  <Switch.HiddenInput />
                  <Switch.Control />
                </Switch.Root>
              }
              w='500px'
            >
              <Input name='push' readOnly placeholder='Push Notifications' />
            </InputGroup>
          </Stack>
        </HStack>

        <Divider />

        <HStack justify='space-between' py={5}>
          <Text className='text-dark font-medium text-sm'>Deactivate Account</Text>
          <HStack align='end'>
            <RHFInput control={control} name='deactivate' readOnly placeholder='Temporarily disable account' label='Deactivate Account' orientation='vertical' width='340px' />
            <Button variant='purple'>Deactivate Account</Button>
          </HStack>
        </HStack>

        <Divider />

        <HStack justify='space-between' py={5}>
          <Text className='text-dark font-medium text-sm'>Export Data</Text>
          <HStack align='end'>
            <RHFInput control={control} name='export' readOnly placeholder='Kareem' label='Export data in downloadable format' orientation='vertical' width='371px' />
            <Button variant='purple'>Download Data</Button>
          </HStack>
        </HStack>

      </Box>
    </>
  );
};

const roles = createListCollection({
  items: [
    { label: 'Admin Access', value: 'admin' },
    { label: 'Super Admin Access', value: 'super-admin' },
  ],
});

export default SecuritySettings;