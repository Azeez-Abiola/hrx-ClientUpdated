import { Box, FileUpload, Flex, Icon, Text } from "@chakra-ui/react"
import { FiUploadCloud } from "react-icons/fi"

interface UploadProps {
    label?: string;
    w?: string | number;
    mr?: string | number;
    paddingX?: string | number;
}
export const FileUploadInput: React.FC<UploadProps> = ({ label, w = 'full', mr, paddingX }) => {
    return (
        <>
            <FileUpload.Root  >
                <FileUpload.HiddenInput />
                <Flex w={'100%'} >
                    <FileUpload.Label color={'#344054'} mr={mr}>{label}</FileUpload.Label>
                    <Box w={w} px={paddingX}>
                        <FileUpload.Dropzone border={'1px solid #EAECF0'} bg={'white'} rounded={'12px'} w={'100%'} placeSelf={'center'} >
                            <Icon border={'1px solid #EAECF0'} rounded={'8px'} padding={'10px'} className="size-[40px] shadow-sm" >
                                <FiUploadCloud />
                            </Icon>
                            <FileUpload.DropzoneContent>
                                <Flex>
                                    <Text color={'#6941C6'} fontWeight={'medium'} mr={1}>Click to upload</Text>
                                    <Text color='#475467'>or drag and drop</Text>
                                </Flex>
                                <Text color="#475467">PDF, DOCS, (max. 20mb)</Text>
                            </FileUpload.DropzoneContent>
                        </FileUpload.Dropzone>
                    </Box>
                </Flex>
            </FileUpload.Root>

        </>
    )
}