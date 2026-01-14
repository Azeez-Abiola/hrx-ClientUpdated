import { Box, Flex } from "@chakra-ui/react"
import { TextLoader } from "@/components/collection/text-loader"
import { Divider } from "@/components/ui/divider"
import { PageTitle } from "@/components/ui/page-title"
import { SectionBox } from "@/components/ui/section-box"
import { Badge } from "@/components/ui/badge"
import { IoMdArrowUp } from "react-icons/io";

const CompanyDetails = () => {
    return (
        <>
            <Flex justify='space-between' align='center'>
                <PageTitle title="Company - UACN" />
                <SectionBox className="flex gap-2">
                    ₦79.95/Share
                    <Badge variant="success" size="sm">
                        <IoMdArrowUp color='#17B26A' /> 20%
                    </Badge>
                </SectionBox>
            </Flex>
            <Divider />
            <Box maxW='1150px' margin='auto'>
                <TextLoader filePath="/text/company-details.md" />
            </Box>
        </>
    )
}

export default CompanyDetails