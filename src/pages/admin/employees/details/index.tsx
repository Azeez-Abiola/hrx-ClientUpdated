import { useState } from 'react';
import { Avatar, Flex, HStack, Stack, Tabs, Text } from '@chakra-ui/react';
import { PageBreadcrumb } from '@/components/ui/page-breadcrumb';
import { GradientTab } from '@/components/common/gradient-tab';
import { AnimatedTabContent } from '@/components/common/animated-tab-content';
import BioData from './bio-data';
import SecuritySettings from './settings';
import SessionHistory from './session-history';
import { PageTitle } from '@/components/common/page-title';

const EmployeeDetails = () => {
  const [activeTab, setActiveTab] = useState('bio-data');

  return (
    <>
      <PageBreadcrumb
        my={4}
        items={[
          { label: 'Employees Database', to: '/admin/employees' },
          { label: 'Tamara Bode', isCurrent: true },
        ]}
      />

      <Tabs.Root
        value={activeTab}
        onValueChange={(activeTab) => setActiveTab(activeTab.value)}
        lazyMount
        unmountOnExit
        variant='plain'
      >
        <Flex justify='space-between' align='center' py={4}>
          <HStack gap={4}>
            <Avatar.Root size='2xl'>
              <Avatar.Image src='/images/jerry.png' />
              <Avatar.Fallback name='Jerry Uke' />
            </Avatar.Root>
            <Stack gap={3}>
              <PageTitle title='Jerry Uke' />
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

        <div className='border-b border-color[#D0D5DD] my-4' />

        <AnimatedTabContent value='bio-data'>
          <BioData />
        </AnimatedTabContent>
        <AnimatedTabContent value='security-settings'>
          <SecuritySettings />
        </AnimatedTabContent>
        <AnimatedTabContent value='session-history'>
          <SessionHistory />
        </AnimatedTabContent>
      </Tabs.Root>
    </>
  );
};

export default EmployeeDetails;
