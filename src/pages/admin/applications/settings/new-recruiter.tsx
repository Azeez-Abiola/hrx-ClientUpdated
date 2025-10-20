
import { Divider } from "@/components/ui/divider"
import { RHFInput } from "@/components/ui/rhf-fields"
import { RecruiterFormData } from "@/schemas"
import { Box, FileUpload, Flex, Icon, IconButton, Text } from "@chakra-ui/react"
import { useForm } from "react-hook-form"
import { FiChevronsRight, FiUploadCloud } from "react-icons/fi"

export const NewRecruiter = () => {
    const { control } = useForm<RecruiterFormData>()
    return (
        <>
            <Flex alignItems={'center'} justifyContent={'space-between'} w={'60%'}>
                <IconButton bg={'#F9FAFB'} variant='outline' size='sm' color={'#98A2B3'} ><FiChevronsRight color="#98A2B3" /> </IconButton>
                <Text font={'18px'} fontWeight={'medium'}> Add Recruiter</Text>
            </Flex >
            <Divider />
            <form>
                <RHFInput name="firstName" control={control} width={'70%'} label="First Name" placeholder="Enter First Name" />
                <Divider />
                <RHFInput name="lastName" control={control} width={'70%'} label="Last Name" placeholder="Enter Last Name" />
                <Divider />
                <RHFInput name="email" control={control} width={'70%'} label="Email" placeholder="Enter Email" />
                <Divider />
                <RHFInput name="phoneNumber" control={control} width={'70%'} label="Phone Number" placeholder="Enter Phone Number" />
                <Divider />


                <FileUpload.Root  >
                    <FileUpload.HiddenInput />
                    <Flex w={'100%'} >
                        <FileUpload.Label color={'#344054'} mr={20}>Photo</FileUpload.Label>
                        <Box w={'60%'}>
                            <FileUpload.Dropzone border={'1px solid #EAECF0'} rounded={'12px'} shadow={'sm'} w={'100%'} placeSelf={'center'} >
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
            </form>

        </>
    )
}