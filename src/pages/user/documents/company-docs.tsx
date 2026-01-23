import { Flex } from "@chakra-ui/react"
import { Divider } from "@/components/ui/divider"
import { PageTitle } from "@/components/ui/page-title"
import { SearchInput } from "@/components/ui/search-input"
import { DataTable } from "@/components/ui/data-table"
import { file } from "@/utils/data"
import { useColumns } from "./columns"
import { SectionBox } from "@/components/ui/section-box"


function CompanyDocuments() {
    const columns = useColumns()
    return (
        <>
            <Flex justify="space-between">
                <PageTitle title="Departmental Documents" subText="Upload, Create or add new document to organization" />
                <SearchInput />
            </Flex>
            <Divider />
            <SectionBox p={0}>
                <PageTitle mb={5} mt={5} title="Periodic Financial Statements" fontSize={'18px'} />
                <DataTable borderRadius={'0px'} data={file} my={'0px'} columns={columns} />
            </SectionBox>
        </>
    )
}

export default DepartmentDocuments