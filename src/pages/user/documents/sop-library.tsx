import { Flex } from "@chakra-ui/react"
import { Divider } from "@/components/ui/divider"
import { PageTitle } from "@/components/ui/page-title"
import { SearchInput } from "@/components/ui/search-input"

const SOPLibrary = () => {
    return (
        <>
            <Flex justify="space-between">
                <PageTitle title="Standard Operating Procedure" subText="Upload, create or add new document" />
                <SearchInput />
            </Flex>
            <Divider />
        </>
    )
}

export default SOPLibrary