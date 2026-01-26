import { Box, Checkbox, FileUpload, Flex, HStack, FormatByte, Icon, Image, Stack, Text, useFileUploadContext } from "@chakra-ui/react"
import { FiUploadCloud } from "react-icons/fi"
import PdfFileIcon from '@/assets/images/pdf-file-icon.png'
import { FaImage } from "react-icons/fa";
import { useEffect } from "react";
interface UploadProps {
    label?: string;
    w?: string | number;
    mr?: string | number;
    orientation?: 'vertical' | 'horizontal';
    onChange?: (file: File[] | null) => void;
    h?: string | number;
    labelWidth?: string | number;
    placeholder?: string;
    onFileChange?: (file: File | null) => void;
}
export const FileUploadInput: React.FC<UploadProps> = ({ label, w = '100%', mr, labelWidth, orientation = 'horizontal', onFileChange }) => {
    return (
        <div className={`w-${w}  flex flex-col justify-center items-center`}>
            <FileUpload.Root
                maxFiles={1}
                onFileChange={(details) => onFileChange?.(details.acceptedFiles[0] || null)}
            >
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

export const SmallFileUpload: React.FC<UploadProps> = ({ label, mr, labelWidth, placeholder = 'Upload image' }) => {
    return (
        <FileUpload.Root maxFiles={1}>
            <Stack gap={1.5}>
                {label &&
                    <FileUpload.Label width={labelWidth ?? 'fit'} color={'#344054'} mr={mr} mb={0}>
                        {label}
                    </FileUpload.Label>
                }
                <FileUpload.HiddenInput accept="image/*" />
                <FileUpload.Trigger w='full' mt={0}>
                    <SmallFileUploadContent placeholder={placeholder} />
                </FileUpload.Trigger>
            </Stack>
        </FileUpload.Root>
    )
}

const SmallFileUploadContent = ({ placeholder }: { placeholder: string }) => {
    const { acceptedFiles } = useFileUploadContext()
    const file = acceptedFiles[0]

    return (
        <Flex
            border='1px solid #D0D5DD'
            rounded='md'
            p={2}
            align='center'
            justify='space-between'
            bg='white'
            _hover={{ borderColor: '#6941C6' }}
            w='269px'
            h='50px'
            mt={0}
        >
            <HStack gap={2}>
                {file ? (
                    <>
                        <Icon color='#7F56D9'>
                            <FaImage />
                        </Icon>
                        <Text color='#667085' fontSize='sm' fontWeight='medium' truncate>{file.name}</Text>
                    </>
                ) : (
                    <Text color='#667085' fontSize='sm'>{placeholder}</Text>
                )}
            </HStack>
            <Icon color='#667085'>
                <FiUploadCloud />
            </Icon>
        </Flex>
    )
}

export const FileList = () => {
    const fileUpload = useFileUploadContext();
    const files = fileUpload.acceptedFiles;
    if (files.length === 0) return null
    return (
        <FileUpload.ItemGroup w={'full'} mt={2}>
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
                            <Text color="gray.500"><FormatByte value={file.size} />  </Text>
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