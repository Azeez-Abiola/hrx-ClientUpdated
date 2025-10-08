import { useState } from 'react';
import { Avatar, Box, Flex, HStack, Stack, Tabs, Text } from '@chakra-ui/react';
import { PageBreadcrumb } from '@/components/ui/page-breadcrumb';
import { GradientTab } from '@/components/common/gradient-tab';
import { AnimatedTabContent } from '@/components/common/animated-tab-content';
import BioData from './bio-data';
import SecuritySettings from './settings';
import SessionHistory from './session-history';
import { PageTitle } from '@/components/common/page-title';
import { Divider } from '@/components/ui/divider';

const EmployeeDetails = () => {
  const [activeTab, setActiveTab] = useState('bio-data');

  return (
    <>
      <PageBreadcrumb
        my={4}
        items={[
          { label: 'Employees Database', to: '/admin/employees' },
          { label: 'Kareem Adetula', isCurrent: true },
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
            <Avatar.Root size='2xl'>
              <Avatar.Image src='/images/anthony.png' />
              <Avatar.Fallback name='Kareem Adetula' />
            </Avatar.Root>
            <Stack gap={3}>
              <PageTitle title='Kareem Adetula' />
              <Text color='gray.500'>ID- 0345</Text>
            </Stack>
          </HStack>

          <Tabs.List className='border border-color[#D0D5DD] rounded-lg shadow-sm'>
            <GradientTab
              variant='secondary'
              value='bio-data'
              activeTab={activeTab}
              borderRight='1px solid #D0D5DD'
            >
              Bio Data
            </GradientTab>
            <GradientTab
              variant='secondary'
              value='security-settings'
              activeTab={activeTab}
              borderRight='1px solid #D0D5DD'
            >
              Security Settings
            </GradientTab>
            <GradientTab variant='secondary' value='session-history' activeTab={activeTab}>
              Session History
            </GradientTab>
          </Tabs.List>
        </Flex>
        <Divider />
        <Box className='max-w-[936px] m-auto'>
          <AnimatedTabContent value='bio-data'>
            <BioData />
          </AnimatedTabContent>
          <AnimatedTabContent value='security-settings'>
            <SecuritySettings />
          </AnimatedTabContent>
          <AnimatedTabContent value='session-history'>
            <SessionHistory />
          </AnimatedTabContent>
        </Box>
      </Tabs.Root>
    </>
  );
};

export default EmployeeDetails;
