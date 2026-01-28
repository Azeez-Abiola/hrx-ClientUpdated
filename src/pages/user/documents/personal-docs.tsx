import { Flex } from "@chakra-ui/react"
import { Divider } from "@/components/ui/divider"
import { PageTitle } from "@/components/ui/page-title"
import { SearchInput } from "@/components/ui/search-input"
import { DataTable } from "@/components/ui/data-table"
import { file } from "@/utils/data"
import { useColumns } from "./columns"

const PersonalDocuments = () => {
    const columns = useColumns()
    return (
        <>
            <Flex justify="space-between">
                <PageTitle title="Personal Documents" subText="Upload, create or add new document" />
                <SearchInput />
            </Flex>
            <Divider />
            <DataTable data={file} my={'0px'} columns={columns} />
        </>
    )
}

export default PersonalDocuments