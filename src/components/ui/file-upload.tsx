import { FileUpload, Flex, Icon, Text } from "@chakra-ui/react"
import { FiUploadCloud } from "react-icons/fi"

interface UploadProps {
    label?: string;
    w?: string | number;
    mr?: string | number;
    paddingX?: string | number;
    orientation?: 'vertical' | 'horizontal';
    file?: File | null;
}
export const FileUploadInput: React.FC<UploadProps> = ({ label, w = '100%', mr, paddingX, orientation = 'horizontal', file }) => {
    return (
        <div>
            <FileUpload.Root>
                <FileUpload.HiddenInput />
                <Flex
                    direction={orientation === 'vertical' ? 'column' : 'row'}
                    align={orientation === 'vertical' ? 'start' : 'center'}
                    justify={orientation === 'vertical' ? 'start' : 'space-between'}
                    gap={1}
                    w='full'
                >
                    <FileUpload.Label color={'#344054'} mr={mr}>{label}</FileUpload.Label>
                    <div>
                        <FileUpload.Dropzone border={'1px solid #EAECF0'} bg={'red'} rounded={'12px'} w={w}>
                            <Icon border={'1px solid #EAECF0'} className="size-[40px] shadow-sm rounded-[8px] p-[10px]">
                                <FiUploadCloud />
                            </Icon>
                            <FileUpload.DropzoneContent bg='green'>
                                <Flex>
                                    <Text color={'#6941C6'} fontWeight={'medium'} mr={1}>Click to upload</Text>
                                    <Text color='#475467'>or drag and drop</Text>
                                </Flex>
                                <Text color="#475467">PDF, DOCS, (max. 20mb)</Text>
                            </FileUpload.DropzoneContent>
                        </FileUpload.Dropzone>
                    </div>
                </Flex>
                {/* <FileUpload.Item file={file} /> */}
            </FileUpload.Root>
        </div>
    )
}