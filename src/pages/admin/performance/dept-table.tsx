import { useState } from "react";
import { Box, Flex, Tabs } from "@chakra-ui/react";
import { Divider } from "@/components/ui/divider";
import { AnimatedTabContent } from "@/components/common/animated-tab-content";
import { Button } from "@/components/ui/button";
import { FiPlus } from "react-icons/fi";

type TabKey = "all" | "yours" | "shared";

type TabItem = {
  label: string;
  value: TabKey;
  content: React.ReactNode;
};

const TAB_ITEMS: TabItem[] = [
  { label: "View All", value: "all", content: "all files" },
  { label: "Your Files", value: "yours", content: "your files" },
  { label: "Shared Files", value: "shared", content: "shared files" },
];

const DepartmentPerformanceTable = () => {
  const [activeTab, setActiveTab] = useState<TabKey>('all');

  return (
    <Box>
      <Tabs.Root
        value={activeTab}
        onValueChange={(e) => setActiveTab(e.value as TabKey)}
        lazyMount
        unmountOnExit
        variant='subtle'
      >
        <Flex className='justify-between items-center border border color[#EAECF0] p-2 rounded-md'>
          <Tabs.List className='flex items-center h-[40px] gap-x-4 p-6 border border-color[#EAECF0] rounded-md font-medium text-gray-500'>
            {TAB_ITEMS.map(({ value, label }, index) => (
              <>
                <Tabs.Trigger
                  key={value}
                  value={value}
                  transition='all 0.2s'
                  _selected={{
                    fontWeight: 'bold',
                    color: 'gray.900'
                  }}
                >
                  {label}
                </Tabs.Trigger>
                {index < TAB_ITEMS.length - 1 && (
                  <Divider key={`divider-${value}`} orientation='vertical' className='!h-[40px]' />
                )}
              </>
            ))}
          </Tabs.List>

          <Button variant='plain' icon={<FiPlus />} children='Add Filter' />
        </Flex>

        {TAB_ITEMS.map(({ value, content }) => (
          <AnimatedTabContent value={value} key={value}>
            {content}
          </AnimatedTabContent>
        ))}
      </Tabs.Root>
    </Box>
  )
}

export default DepartmentPerformanceTable;