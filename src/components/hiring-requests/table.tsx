import { useNavigate } from "react-router";
import { Box, Flex, HStack } from "@chakra-ui/react";
import { DataTable } from "../ui/data-table";
import { useColumns } from "./columns";
import { data } from "@/utils/data";
import { PageTitle } from "../common/page-title";
import { Button, MoreButton } from "../ui/button";
import { FaPlus } from "react-icons/fa6";
import { FiDownloadCloud } from "react-icons/fi";
import { SearchInput } from "../ui/search-input";

const HiringRequestsTable = () => {
  const columns = useColumns();
  const navigate = useNavigate();

  return (
    <Box bg="white" border="1px solid #EAECF0" rounded="16px" px={6} py={4}>
      <Flex justify="space-between" mb={4}>
        <PageTitle
          title="Hiring Requests"
          subText="List of all requested applications sent in."
          fontSize="20px"
        />

        <HStack gap={3} align="center">
          <SearchInput />
          <Button variant="ghost" icon={<FiDownloadCloud />}>
            Download CSV
          </Button>
          <Button icon={<FaPlus />} onClick={() => navigate("/admin/applications/new")} iconColor="white">
            Create Application
          </Button>
          <MoreButton />
        </HStack>
      </Flex>
      <Box bg="white">
        <DataTable columns={columns} data={data} />
      </Box>
    </Box>
  );
};

export default HiringRequestsTable;