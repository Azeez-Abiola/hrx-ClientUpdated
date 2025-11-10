import { Flex, HStack } from "@chakra-ui/react";
import { PageTitle } from "@/components/common/page-title"
import { DownloadCsvButton } from "@/components/ui/button";
import { SearchInput } from "@/components/ui/search-input";

const DepartmentPerformance = () => {
  return (
    <Flex justify='space-between'>
      <PageTitle title="Digital Innovation" subText="Seamlessly track manage every employee under this department" />
      <HStack>
        <DownloadCsvButton onClick={() => { }} />
        <SearchInput />
      </HStack>
    </Flex>
  )
};

export default DepartmentPerformance;