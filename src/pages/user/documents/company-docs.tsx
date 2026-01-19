import { Flex } from "@chakra-ui/react"
import { Divider } from "@/components/ui/divider"
import { PageTitle } from "@/components/ui/page-title"
import { SearchInput } from "@/components/ui/search-input"

const DepartmentDocuments = () => {
    return (
        <>
            <Flex justify="space-between">
                <PageTitle title="Department Documents" subText="Upload, create or add new document" />
                <SearchInput />
            </Flex>
            <Divider />
        </>
    )
}

export default DepartmentDocuments