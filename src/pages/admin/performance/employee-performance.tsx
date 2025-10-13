import { PageTitle } from "@/components/common/page-title"
import { Button, DownloadCsvButton } from "@/components/ui/button";
import { PageBreadcrumb } from "@/components/ui/page-breadcrumb";
import { SearchInput } from "@/components/ui/search-input";
import { Flex, HStack } from "@chakra-ui/react";
import { FiPlus } from "react-icons/fi";

const EmployeePerformance = () => {
  return (
    <>
      <PageBreadcrumb
        my={4}
        items={[
          { label: 'Performance Management', to: '/admin/performance' },
          { label: 'Tech Hub', to: '/admin/performance/details/department' },
          { label: 'Tamara Bode', isCurrent: true }
        ]}
      />
      <Flex>
        <PageTitle title="Objectives and Key Results" />
        <HStack>
          <SearchInput />
          <DownloadCsvButton onClick={() => { }} />
          <Button icon={<FiPlus />} children='Add OKR' />
        </HStack>
      </Flex>
    </>
  )
};

export default EmployeePerformance;