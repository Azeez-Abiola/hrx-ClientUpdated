import { useState } from "react";
import { Box, Flex, Tabs } from "@chakra-ui/react";
import { Divider } from "@/components/ui/divider";
import { AnimatedTabContent } from "@/components/common/animated-tab-content";
import { Button } from "@/components/ui/button";
import { FiPlus } from "react-icons/fi";

const DepartmentPerformanceTable = () => {
  const [activeTab, setActiveTab] = useState('all');

  return (
    <Box>
      <Tabs.Root
        value={activeTab}
        onValueChange={(activeTab) => setActiveTab(activeTab.value)}
        lazyMount
        unmountOnExit
        variant='subtle'
      >
        <Flex className='justify-between items-center border border color[#EAECF0] p-2 rounded-md'>
          <Tabs.List className='flex items-center h-[40px] gap-x-4 p-6 border border-color[#EAECF0] rounded-md font-medium text-gray-500'>
            <Tabs.Trigger
              value='all'
              className={activeTab === 'all' ? 'font-bold text-gray-900' : ''}
            >
              View All
            </Tabs.Trigger>
            <Divider orientation='vertical' className='!h-[40px]' />
            <Tabs.Trigger
              value='yours'
              className={activeTab === 'yours' ? 'font-bold text-gray-900' : ''}
            >
              Your Files
            </Tabs.Trigger>
            <Divider orientation='vertical' className='!h-[40px]' />
            <Tabs.Trigger
              value='shared'
              className={activeTab === 'shared' ? 'font-bold text-gray-900' : ''}
            >
              Shared Files
            </Tabs.Trigger>
          </Tabs.List>

          <Button variant='plain' icon={<FiPlus />} children='Add Filter' />
        </Flex>

        <AnimatedTabContent value='all'>
          all files
        </AnimatedTabContent>
        <AnimatedTabContent value='yours'>
          your files
        </AnimatedTabContent>
        <AnimatedTabContent value='shared'>
          shared files
        </AnimatedTabContent>
      </Tabs.Root>
    </Box>
  )
}

export default DepartmentPerformanceTable;