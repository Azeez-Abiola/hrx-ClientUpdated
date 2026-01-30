import { PageTitle } from "@/components/ui/page-title"
import { Button } from "@/components/ui/button"
import { Divider } from "@/components/ui/divider"
import { FileUploadInput } from "@/components/ui/file-upload"
import { RHFInput, RHFSelect } from "@/components/ui/rhf-fields/rhf-fields"
import { CaseStudyFormData } from "@/schemas"
import { applicationStages, department, recruiters, roleData } from "@/utils/data"
import { Flex, HStack } from "@chakra-ui/react"
import { useForm } from "react-hook-form"

export default function NewCaseStudy() {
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
                <FileUploadInput label="Upload Case Study" />
            </form>

            <HStack placeSelf={'flex-end'} mt={'24px'}>
                <Button variant='outline' onClick={() => window.history.back()} >Cancel</Button>
                <Button variant='primary'>Submit</Button>
            </HStack>

        </>
    )
}

