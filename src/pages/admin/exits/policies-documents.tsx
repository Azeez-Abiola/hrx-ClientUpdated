import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/data-table";
import { Divider } from "@/components/ui/divider";
import { PageBreadcrumb } from "@/components/ui/page-breadcrumb";
import { PageTitle } from "@/components/ui/page-title";
import { SearchInput } from "@/components/ui/search-input";
import { file, policy } from "@/utils/data";
import { Box, Flex, HStack } from "@chakra-ui/react";
import { LuListFilter } from "react-icons/lu";
import { usePolicyColumns } from "./exit-policies-column";
import { useColumns } from "../applications/documents/columns";

export default function PolicyDocuments() {
    const policyColumns = usePolicyColumns()
    const documentColumns = useColumns()
    return (
        <>
            <PageBreadcrumb items={[{ label: 'Exit Management', href: '/admin/exits' }, { label: 'Policy & Documents', isCurrent: true }]} showHome />
            <PageTitle title="Policy & Documents" mt={4} />
            <Divider />
            <HStack justifyContent={'space-between'}>
                <PageTitle title="Policies" fontSize={'18px'} />
                <HStack>
                    <SearchInput />
                    <Button className='bg-white ml-3' icon={<LuListFilter />} variant='ghost' children='Filters' />
                </HStack>
            </HStack >
            <DataTable columns={policyColumns} data={policy} />
            <Box bg="white" mt={4} border="1px solid #EAECF0" rounded="16px" px={0} py={4}>
                <HStack px={6} py={5} borderBottom={'1px solid #EAECF0'} justifyContent={'space-between'}>
                    <PageTitle fontSize={'18px'} title='Created Documents' subText='Files and assets that have been attached to this project.' />
                    <Flex>
                        <SearchInput />
                        <Button className='bg-white ml-3' icon={<LuListFilter />} variant='ghost' children='Filters' />
                    </Flex>
                </HStack>
                <Box>
                    <DataTable my={1} borderRadius={'0px'} headerColor="#F9FAFB" columns={documentColumns} data={file} />
                </Box>
            </Box>
        </>
    )
}