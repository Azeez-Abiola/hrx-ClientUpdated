import { Box, Checkbox, FileUpload, Flex, Icon, Image, Text, useFileUploadContext } from "@chakra-ui/react"
import { FiUploadCloud } from "react-icons/fi"
import PdfFileIcon from '@/assets/images/pdf-file-icon.png'

interface UploadProps {
    label?: string;
    w?: string | number;
    mr?: string | number;
    paddingX?: string | number;
    orientation?: 'vertical' | 'horizontal';
    file?: File | null;
    h?: string | number;
    labelWidth?: string | number;
}
export const FileUploadInput: React.FC<UploadProps> = ({ label, w = '100%', h = 'auto', mr, paddingX, labelWidth, orientation = 'horizontal', file }) => {
    return (
        <div className={`w-${w}  flex flex-col justify-center items-center`}>
            <FileUpload.Root maxFiles={10} >
                <FileUpload.HiddenInput />
                <Flex
                    direction={orientation === 'vertical' ? 'column' : 'row'}
                    align={orientation === 'vertical' ? 'start' : 'center'}
                    justify={orientation === 'vertical' ? 'start' : 'space-between'}
                    gap={1}
                    w='full'
                >
                    <FileUpload.Label width={labelWidth ?? 'fit'} color={'#344054'} mr={mr}>{label}</FileUpload.Label>
                    <div className='w-full'>
                        <FileUpload.Dropzone border={'1px solid #EAECF0'} bg={'white'} rounded={'12px'} w={w}>
                            <Icon border={'1px solid #EAECF0'} className="size-[40px] shadow-sm rounded-[8px] p-[10px]">
                                <FiUploadCloud />
                            </Icon>
                            <FileUpload.DropzoneContent bg='transparent'>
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
                <FileList />
            </FileUpload.Root>
        </div>
    )
}

export const FileList = () => {
    const fileUpload = useFileUploadContext();
    const files = fileUpload.acceptedFiles;
    if (files.length === 0) return null
    return (
        <FileUpload.ItemGroup w={'full'} >
            {files.map((file) => (
                <FileUpload.Item
                    w="full"
                    className="justify-between"
                    border={'1px solid #EAECF0'}
                    file={file}
                    bg={'#F9FAFB'}
                    p={4}
                    rounded={'lg'}
                    key={file.name}
                >
                    <Flex>
                        <Image mr={2} src={PdfFileIcon} boxSize="8" />
                        <Box>
                            <Text fontSize={'sm'} fontWeight="medium">{file.name}</Text>
                            <Text color="gray.500">{file.size} bytes </Text>
                        </Box>

                    </Flex>

                    <Checkbox.Root colorPalette={'purple'} defaultChecked rounded={'md'} border={'1px solid #D0D5DD'}>
                        <Checkbox.HiddenInput />
                        <Checkbox.Control>
                            <Checkbox.Indicator />
                        </Checkbox.Control>
                    </Checkbox.Root>

                </FileUpload.Item>))}
        </FileUpload.ItemGroup>
    )
}