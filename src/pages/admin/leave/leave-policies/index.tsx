import { Button } from "@/components/ui/button"
import { DataTable } from "@/components/ui/data-table"
import { PageBreadcrumb } from "@/components/ui/page-breadcrumb"
import { SearchInput } from "@/components/ui/search-input"
import { Box, Flex, HStack } from "@chakra-ui/react"
import { BsPlus } from "react-icons/bs"
import { useColumns } from "./columns"
import { leaveTypes } from "@/utils/data"
import { PageTitle } from "@/components/ui/page-title"

export default function LeavePolicies() {
    const columns = useColumns()
    return (
        <div>
            <PageBreadcrumb items={[{ label: 'Leave' }, { isCurrent: true, label: 'Leave Policies' }]} />
            <HStack mt={5} justifyContent={'space-between'}>
                <PageTitle title="Leave Policies" />
                <Flex gap={2}>
                    <Button variant="outline" children={'Upload Leave Policy'} />
                    <Button variant="primary" icon={<BsPlus />} children={'Create Leave Policy'} />
                </Flex>
            </HStack>
            <Box mt={8} bg='white' border='1px solid #EAECF0' rounded='16px' px={6} py={4}>
                <HStack justifyContent={'space-between'}>
                    <PageTitle title='Policies' subText='List of leave policies to abide by' fontSize={'18px'} />
                    <SearchInput />
                </HStack>
                <DataTable columns={columns} data={leaveTypes} />
            </Box>

        </div>
    )
}