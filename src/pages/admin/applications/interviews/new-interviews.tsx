import { PageTitle } from "@/components/common/page-title"
import { Button } from "@/components/ui/button"
import { RHFInput, RHFSelect } from "@/components/ui/rhf-fields"
import { InterviewsFormData, NewInterviewsSchema } from "@/schemas"
import { Breadcrumb, createListCollection, Flex, HStack } from "@chakra-ui/react"
import { useForm } from "react-hook-form"
import { BsHouse } from "react-icons/bs"
import { roleData } from "@/utils/data"

export const NewInterviews = () => {
    const { control } = useForm<InterviewsFormData>({

    })
    return (
        <>
            <Breadcrumb.Root my={4}>
                <Breadcrumb.List>
                    <Breadcrumb.Item><Breadcrumb.Link mx={1}><BsHouse /></Breadcrumb.Link></Breadcrumb.Item>
                    <Breadcrumb.Separator />
                    <Breadcrumb.Item><Breadcrumb.Link mx={1}>Interviews</Breadcrumb.Link></Breadcrumb.Item>
                    <Breadcrumb.Separator />
                    <Breadcrumb.Item><Breadcrumb.CurrentLink mx={1} fontWeight={"semibold"}>New Interviews</Breadcrumb.CurrentLink></Breadcrumb.Item>
                </Breadcrumb.List>
            </Breadcrumb.Root>
            <Flex justifyContent={'space-between'} mb={8} alignContent={'center'} borderBottom={'1px solid #EAECF0'} py={'1rem'}>
                <PageTitle title="New Interview Event" />
                <HStack>
                    <Button variant="ghost" children='Cancel' />
                    <Button variant="primary" children='Submit' />
                </HStack>
            </Flex>
            <form>
                <RHFInput name='interviewTitle' control={control} label="Interview Title" />
                <RHFSelect name="interviewType" control={control} collection={interviewTypes} label="Interview Type" />
                <RHFSelect name="vacantJobRoles" control={control} collection={roleData} label="Vacant Job Roles" />
                <RHFSelect control={control} name="interviewers" collection={interviewers} label="Interviewers" />
            </form>
        </>
    )
}

const interviewTypes = createListCollection({
    items: [{ label: 'Virtual', value: 'virtual' }, { label: 'Physical', value: 'physical' }]
})

const interviewers = createListCollection({
    items: [
        { label: 'Callover Supervisor', value: 'Callover Supervisor', department: 'Electrical', status: 'Open', location: 'Kano', gender: 'Both' },
        { label: 'Mill Electrical Engineer', value: 'Mill Electrical Engineer', department: 'Electrical', status: 'Open', location: 'Kano', gender: 'Both' },
        { label: 'Area Sales Representative, Ikeja', value: 'Area Sales Representative, Ikeja', department: 'Sales', status: 'Open', location: 'Kano', gender: 'Both' },
    ],
})