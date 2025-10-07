import { Box, Flex, HStack } from "@chakra-ui/react"
import { PageTitle } from "@/components/common/page-title";
import { SearchInput } from "@/components/ui/search-input";
import { DownloadCsvButton, FilterButton } from "@/components/ui/button";
import { DataTable } from "@/components/ui/data-table";
import { Employee } from "@/utils/model";
import { useColumns } from "./columns";
import { data } from "@/utils/data";

const EmployeesTable = () => {
  const columns = useColumns();

  return (
    <Box>
      <Flex justify="space-between" className="mt-10">
        <PageTitle title="Employee Data" fontSize="20px" />          
        <HStack gap={3} align="center">
          <SearchInput />
          <DownloadCsvButton onClick={() => { }} />
          <FilterButton onClick={() => { }} />
        </HStack>
      </Flex>

      <DataTable<Employee, unknown>
        columns={columns}
        data={data.filter((item): item is Employee => (item as Employee).position !== undefined)}
      />
    </Box>
  )
};

export default EmployeesTable;