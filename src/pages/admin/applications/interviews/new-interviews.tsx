import { PageTitle } from "@/components/ui/page-title"
import { Button } from "@/components/ui/button"
import { RHFInput, RHFSelect } from "@/components/ui/rhf-fields/rhf-fields"
import { InterviewsFormData } from "@/schemas"
import { createListCollection, Flex, HStack } from "@chakra-ui/react"
import { useForm } from "react-hook-form"
import { roleData } from "@/utils/data"
import { PageBreadcrumb } from "@/components/ui/page-breadcrumb"
import { Divider } from "@/components/ui/divider"

export default function NewInterviews() {
    const { control } = useForm<InterviewsFormData>({

    })
    return (
        <>
            <PageBreadcrumb my={4} items={[
                { label: 'Interviews', to: '/admin/applications/interviews' },
                { label: 'New Interviews', isCurrent: true }]} />
            <Flex justifyContent={'space-between'} mb={8} alignContent={'center'} borderBottom={'1px solid #EAECF0'} py={'1rem'}>
                <PageTitle title="New Interview Event" />
                <HStack>
                    <Button variant="ghost" children='Cancel' onClick={() => window.history.back()} />
                    <Button variant="primary" children='Submit' />
                </HStack>
            </Flex>
            <form>
                <RHFInput name='interviewTitle' control={control} width={'60%'} label="Interview Title" placeholder="Enter Interview Title" />
                <Divider />
                <RHFSelect name="interviewType" control={control} width={'60%'} collection={interviewTypes} label="Interview Type" placeholder="Select Interview Type" />
                <Divider />
                <RHFSelect name="vacantJobRoles" control={control} width={'60%'} collection={roleData} label="Vacant Job Roles" placeholder="Select Vacant Job Roles" />
                <Divider />
                <RHFSelect control={control} avatar multiple name="interviewers" width={'60%'} collection={interviewers} label="Interviewers" placeholder="Select Interviewers" />
                <Divider />
                <RHFInput name="department" control={control} width={'60%'} label="Department" placeholder="Enter Department" />
                <Divider />
                <RHFSelect name="applicants" control={control} width={'60%'} collection={roleData} label="Applicants" placeholder="Select Applicants" />
                <Divider />
                <RHFInput name="interviewDate" control={control} width={'60%'} label="Interview Date" placeholder="Enter Interview Date" />
                <Divider />
                <RHFInput name="interviewStartTime" control={control} width={'60%'} label="Interview Start Time" placeholder="Enter Interview Start Time" />
                <Divider />
                <RHFInput name="interviewEndTime" control={control} width={'60%'} label="Interview End Time" placeholder="Enter Interview End Time" />
                <Divider />
                <RHFInput name="interviewVenue" control={control} width={'60%'} label="Interview Venue" placeholder="Enter Interview Venue" />
                <Divider />
            </form>
        </>
    )
}

const interviewTypes = createListCollection({
    items: [{ label: 'Virtual', value: 'virtual' }, { label: 'Physical', value: 'physical' }]
})

const interviewers = createListCollection({
    items: [
        { label: 'Jerry Uke', value: 'jerryuke', avatar: '/images/jerry.png' },
        { label: 'Saleem Aliyu', value: 'saleemaliyu', avatar: '/images/teni.png' },
        { label: 'Debira Adisa', value: 'debiraadisa', avatar: '/images/debira.png' },
    ],
})

