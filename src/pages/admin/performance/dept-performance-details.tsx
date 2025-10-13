import { Flex, HStack } from "@chakra-ui/react"
import { PageTitle } from "@/components/common/page-title"
import { SearchInput } from "@/components/ui/search-input"
import { PageBreadcrumb } from "@/components/ui/page-breadcrumb"
import { Button, DownloadCsvButton } from "@/components/ui/button"
import { FiPlus } from "react-icons/fi"
import DepartmentPerformanceTable from "./dept-table"

const DepartmentPerformanceDetails = () => {
  return (
    <>
      <PageBreadcrumb
        my={4}
        items={[
          { label: 'Performance Management', to: '/admin/performance' },
          { label: 'Tech Hub', isCurrent: true },
        ]}
      />
      <Flex justify='space-between' py={8}>

        <PageTitle
          title='Tech Hub'
          subText='Seamlessly manage every employee under this department'
        />
        <HStack>
          <SearchInput />
          <DownloadCsvButton onClick={() => { }} />
          <Button icon={<FiPlus />}>
            Add Member
          </Button>
        </HStack>
      </Flex>

      <DepartmentPerformanceTable />
    </>
  )
};

export default DepartmentPerformanceDetails;