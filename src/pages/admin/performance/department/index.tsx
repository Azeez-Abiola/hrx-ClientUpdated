import { useEffect, useMemo, useState } from "react";
import { Box, Flex, HStack, Tabs } from "@chakra-ui/react";
import { Divider } from "@/components/ui/divider";
import { AnimatedTabContent } from "@/components/common/tab/animated-tab-content";
import { Button, DownloadCsvButton } from "@/components/ui/button";
import { FiPlus } from "react-icons/fi";
import { DepartmentEmployeesTable } from "./employees";
import { PageTitle } from "@/components/ui/page-title";
import { PageBreadcrumb } from "@/components/ui/page-breadcrumb";
import { SearchInput } from "@/components/ui/search-input";
import useDepartmentStore from "@/store/department";
import { useParams } from "react-router-dom";

type TabKey = "employees" | "objectives";

type TabItem = {
  label: string;
  value: TabKey;
  content: React.ReactNode;
};

const TAB_ITEMS: TabItem[] = [
  { label: "Department Employees", value: "employees", content: <DepartmentEmployeesTable /> },
  { label: "Department Objectives", value: "objectives", content: "department objectives" },
];

const DepartmentDetails = () => {
  const [activeTab, setActiveTab] = useState<TabKey>('employees');

  const { id } = useParams<{ id: string }>();
  const { departments, fetchDepartments } = useDepartmentStore();

  useEffect(() => {
    if (!departments.length) {
      fetchDepartments();
    }
  }, [departments.length, fetchDepartments]);
  const department = useMemo(
    () => departments.find((d) => d._id === id),
    [departments, id]
  );

  const deptName = department?.name || "Department";
  const deptDescription = department?.description || "Department Description";

  return (
    <Box>
      <PageBreadcrumb
        my={4}
        items={[
          { label: 'Performance Management', to: '/admin/performance' },
          { label: deptName, isCurrent: true },
        ]}
      />
      <Flex justify='space-between' py={8}>

        <PageTitle
          title={deptName}
          subText={deptDescription}
        />
        <HStack>
          <SearchInput />
          <DownloadCsvButton onClick={() => { }} />
          <Button icon={<FiPlus />}>
            Add Member
          </Button>
        </HStack>
      </Flex>

      <Tabs.Root
        value={activeTab}
        onValueChange={(e) => setActiveTab(e.value as TabKey)}
        lazyMount
        unmountOnExit
        variant='subtle'
      >
        <Flex className='justify-between items-center border border color[#EAECF0] p-2 rounded-md'>
          <Tabs.List className='flex items-center h-[40px] gap-x-4 p-6 border border-[#EAECF0] rounded-md font-medium text-gray-500'>
            {TAB_ITEMS.map(({ value, label }, index) => (
              <>
                <Tabs.Trigger
                  key={index}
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

export default DepartmentDetails;