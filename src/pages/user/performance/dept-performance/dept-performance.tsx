import { Flex, HStack } from "@chakra-ui/react";
import { PageTitle } from "@/components/ui/page-title"
import { DownloadCsvButton } from "@/components/ui/button";
import { SearchInput } from "@/components/ui/search-input";
import { DataTable } from "@/components/ui/data-table";
import { DepartmentPerformace } from "@/utils/data";
import { useColumns } from "./columns";

const DepartmentPerformance = () => {
  const columns = useColumns();
  return (
    <>
      <Flex justify='space-between'>
        <PageTitle title="Digital Innovation" subText="Seamlessly track manage every employee under this department" />
        <HStack>
          <DownloadCsvButton onClick={() => { }} />
          <SearchInput />
        </HStack>
      </Flex>
      <DataTable columns={columns} data={DepartmentPerformace} />
    </>
  )
};

export default DepartmentPerformance;