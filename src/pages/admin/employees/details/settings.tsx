import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Flex, HStack, Box, Text, createListCollection, Stack } from "@chakra-ui/react";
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
          <div>
            <RHFSelect readOnly collection={roles} name='role' control={control} placeholder='Admin Access' width='500px' />
          </div>
        </HStack>
        <Divider />
        <HStack justify='space-between' py={5}>
          <Text className='text-dark font-medium text-sm'>Password</Text>
          <Stack gap={4}>
            <RHFInput control={control} type='password' placeholder='******' label='Current password' name='password' orientation='vertical' />
            <RHFInput control={control} type='password' placeholder='******' label='New Password' name='password' orientation='vertical' />
            <RHFInput control={control} type='password' placeholder='******' label='Confirm new password' name='password' orientation='vertical' />
          </Stack>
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