import { DownloadCsvButton } from "@/components/ui/button";
import { DataTable } from "@/components/ui/data-table";
import { PageBreadcrumb } from "@/components/ui/page-breadcrumb";
import { PageTitle } from "@/components/ui/page-title";
import { SearchInput } from "@/components/ui/search-input";
import { Box, HStack } from "@chakra-ui/react";
import { useColumns } from "./exit-history-columns";
import { data } from "@/utils/data";

export default function ExitHistory() {
    const columns = useColumns()
    return (
        <>
            <PageBreadcrumb items={[{ label: 'Exit Management', href: '/admin/exits' }, { label: 'Exit History', isCurrent: true }]} showHome />
            <PageTitle mt={4} mb={4} title="Exit History" />
            <Box mt={8} bg='white' border='1px solid #EAECF0' rounded='16px' px={6} py={4}>
                <HStack justifyContent={'space-between'}>
                    <PageTitle title="History" fontSize={'18px'} subText="List of exited employees " />
                    <HStack>
                        <DownloadCsvButton onClick={() => { }} />
                        <SearchInput />
                    </HStack>
                </HStack>
                <DataTable data={data} columns={columns} />
            </Box>
        </>
    )
}