import { useNavigate } from 'react-router-dom';
import { Flex, HStack, Box } from "@chakra-ui/react";
import { PageTitle } from "@/components/common/page-title";
import { Button } from "@/components/ui/button";
import { Divider } from '@/components/ui/divider';

const SecuritySettings = () => {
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

      </Box>
    </>
  );
};

export default SecuritySettings;