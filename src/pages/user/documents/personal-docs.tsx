import { Flex } from "@chakra-ui/react"
import { Divider } from "@/components/ui/divider"
import { PageTitle } from "@/components/ui/page-title"
import { SearchInput } from "@/components/ui/search-input"

const PersonalDocuments = () => {
    return (
        <>
            <Flex justify="space-between">
                <PageTitle title="Personal Documents" subText="Upload, Create or add new document to organization" />
                <SearchInput />
            </Flex>
            <Divider />
        </>
    )
}

export default PersonalDocuments