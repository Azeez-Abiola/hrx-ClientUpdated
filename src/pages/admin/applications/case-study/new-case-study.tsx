import { PageTitle } from "@/components/common/page-title"
import { Button } from "@/components/ui/button"
import { Divider } from "@/components/ui/divider"
import { RHFInput, RHFSelect } from "@/components/ui/rhf-fields"
import { CaseStudyFormData } from "@/schemas"
import { applicationStages, department, recruiters, roleData } from "@/utils/data"
import { Box, FileUpload, Flex, HStack, Icon, Text } from "@chakra-ui/react"
import { useForm } from "react-hook-form"
import { FiUploadCloud } from "react-icons/fi"

export const NewCaseStudy = () => {
    const { control } = useForm<CaseStudyFormData>()
    return (
        <>
            <Flex justifyContent={'space-between'}>
                <PageTitle title='New Case Study' fontSize='18px' />
                <HStack>
                    <Button variant='outline' onClick={() => window.history.back()} >Cancel</Button>
                    <Button variant='primary'>Submit</Button>
                </HStack>
            </Flex>

            <form>
                <RHFSelect control={control} name="role" width={'60%'} collection={roleData} label="Role" placeholder="Select Roles" />
                <Divider />
                <RHFSelect control={control} name="department" width={'60%'} collection={department} label="Department" placeholder="Select Department" />
                <Divider />
                <RHFSelect name="applicationStage" control={control} width={'60%'} collection={applicationStages} label="Application Stage" placeholder="Select Application Stage" />
                <Divider />
                <RHFSelect name="recruiter" avatar control={control} width={'60%'} collection={recruiters} label="Recruiter" placeholder="Select Recruiter" />
                <Divider />
                <RHFInput name="duration" control={control} width={'60%'} label="Duration" placeholder="Enter Duration" />
                <Divider />
                <RHFInput name="dueDate" control={control} width={'60%'} label="Due Date" placeholder="Enter Due Date" />
                <Divider />
                <FileUpload.Root  >
                    <FileUpload.HiddenInput />
                    <Flex w={'100%'} >
                        <FileUpload.Label color={'#344054'} mr={20}>Upload Case Study</FileUpload.Label>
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

            <HStack placeSelf={'flex-end'} mt={'24px'}>
                <Button variant='outline' onClick={() => window.history.back()} >Cancel</Button>
                <Button variant='primary'>Submit</Button>
            </HStack>

        </>
    )
}

