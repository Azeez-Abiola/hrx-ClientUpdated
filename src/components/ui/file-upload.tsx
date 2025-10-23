import { Box, FileUpload, Flex, Icon, Text } from "@chakra-ui/react"
import { FiUploadCloud } from "react-icons/fi"

interface UploadProps {
    label: string
}
export const FileUploads: React.FC<UploadProps> = ({ label }) => {
    return (
        <>
            <FileUpload.Root  >
                <FileUpload.HiddenInput />
                <Flex w={'100%'} >
                    <FileUpload.Label color={'#344054'} mr={20}>{label}</FileUpload.Label>
                    <Box w={'60%'}>
                        <FileUpload.Dropzone border={'1px solid #EAECF0'} bg={'white'} rounded={'12px'} shadow={'sm'} w={'100%'} placeSelf={'center'} >
                            <Icon border={'1px solid #EAECF0'} rounded={'8px'} padding={'10px'} className="size-[40px] shadow-sm" >
                                <FiUploadCloud />
                            </Icon>
                            <FileUpload.DropzoneContent>
                                <Flex>
                                    <Text color={'#6941C6'} fontWeight={'medium'} mr={1}>Click to upload</Text> or drag and drop
                                </Flex>
                                <Box color="fg.muted">PDF, DOCS, (max. 20mb)</Box>
                            </FileUpload.DropzoneContent>
                        </FileUpload.Dropzone>
                        <FileUpload.List />
                    </Box>
                </Flex>
            </FileUpload.Root>

        </>
    )
}