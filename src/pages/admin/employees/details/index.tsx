import { useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { Box, Flex, HStack, Stack, Tabs, Text } from '@chakra-ui/react';
import { PageBreadcrumb } from '@/components/ui/page-breadcrumb';
import { GradientTab } from '@/components/common/gradient-tab';
import { AnimatedTabContent } from '@/components/common/animated-tab-content';
import BioData from './bio-data';
import SecuritySettings from './settings';
import SessionHistory from './session-history';
import { PageTitle } from '@/components/common/page-title';
import { Divider } from '@/components/ui/divider';
import { UseAvatar } from '@/components/ui/avatar';
import { User } from '@/utils/model';

const EmployeeDetails = () => {
  const [activeTab, setActiveTab] = useState('bio-data');
  const { id } = useParams();
  const { state } = useLocation();
  const user = (state?.user as User | undefined) || undefined;

  return (
    <>
      <PageBreadcrumb
        my={4}
        items={[
          { label: 'Employees Database', to: '/admin/employees' },
          { label: user ? `${user.firstName} ${user.lastName}` : `Employee ${id}`, isCurrent: true },
        ]}
      />

      <Tabs.Root
        value={activeTab}
        onValueChange={(activeTab) => setActiveTab(activeTab.value)}
        lazyMount
        unmountOnExit
        variant='plain'
      >
        <Flex justify='space-between' align='center' py={5}>
          <HStack gap={4}>
            <UseAvatar
              initials={`${user?.firstName?.[0] ?? ''}${user?.lastName?.[0] ?? ''}`.toUpperCase()}
              src='/images/anthony.png' size='2xl' />
            <Stack gap={3}>
              <PageTitle title={user ? `${user.firstName} ${user.lastName}` : 'Employee'} />
              <Text color='gray.500'>{user?.employeeId ?? id}</Text>
            </Stack>
          </HStack>

          <Tabs.List className='border border-color[#D0D5DD] rounded-lg shadow-sm flex items-center h-[40px]'>
            <GradientTab
              variant='secondary'
              value='bio-data'
              activeTab={activeTab}
            >
              Bio Data
            </GradientTab>
            <Divider orientation='vertical' h='40px' />
            <GradientTab
              variant='secondary'
              value='security-settings'
              activeTab={activeTab}
            >
              Security Settings
            </GradientTab>
            <Divider orientation='vertical' h='40px' />

            <GradientTab variant='secondary' value='session-history' activeTab={activeTab}>
              Session History
            </GradientTab>
          </Tabs.List>
        </Flex>
        <Divider />
        <Box className='max-w-[936px] m-auto'>
          <AnimatedTabContent value='bio-data'>
            <BioData user={user} />
          </AnimatedTabContent>
          <AnimatedTabContent value='security-settings'>
            <SecuritySettings user={user} />
          </AnimatedTabContent>
          <AnimatedTabContent value='session-history'>
            <SessionHistory user={user} />
          </AnimatedTabContent>
        </Box>
      </Tabs.Root>
    </>
  );
};

export default EmployeeDetails;
