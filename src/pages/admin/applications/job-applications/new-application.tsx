import { PageTitle } from "@/components/common/page-title"
import { Button } from "@/components/ui/button"
import { Breadcrumb, createListCollection, Flex, HStack } from "@chakra-ui/react"
import { BsHouse } from "react-icons/bs"
import { useForm } from 'react-hook-form'
import type { ApplicationFormData } from "@/schemas/index"
import { RHFInput, RHFSelect, RHFTextarea } from "@/components/ui/rhf-fields"

const NewApplications = () => {
    const {
        control,
    } = useForm<ApplicationFormData>({
        defaultValues: {
            gender: []
        }
    })

    return (
    <Flex flexDirection={'column'} p={'2rem'}>
        <Breadcrumb.Root>
            <Breadcrumb.List>
                <Breadcrumb.Item><Breadcrumb.Link><BsHouse /></Breadcrumb.Link></Breadcrumb.Item>
                <Breadcrumb.Separator />
                <Breadcrumb.Item><Breadcrumb.Link href="/admin/job-applications">Job Applications</Breadcrumb.Link></Breadcrumb.Item>
                <Breadcrumb.Separator />
                <Breadcrumb.Item><Breadcrumb.CurrentLink fontWeight={"semibold"}>New Applications</Breadcrumb.CurrentLink></Breadcrumb.Item>
            </Breadcrumb.List>
        </Breadcrumb.Root>
        <Flex justifyContent={'space-between'} mt={'1rem'} borderBottom={'1px solid #EAECF0'} pb={'2rem'}>
            <PageTitle title='New Applications' />
            <HStack>
                <Button variant="ghost" disabled children='Save to drafts' />
                <Button variant="ghost" children='Cancel' />
                <Button variant="primary" children='Submit' />
            </HStack>
        </Flex>
        <form >
            <RHFSelect name="jobTitle" control={control} collection={jobRequest} placeholder="Select" label="Job Title" description="Select from the requirement requests" />
            <RHFInput name="department" control={control} label="Department" value={jobRequest.items[0].department} />
            <RHFTextarea name="jobDescription" control={control} label="Description" placeholder="Select" description="A quick description of the job role." />
            <RHFInput name="experienceLevel" control={control} label="Experience Level" placeholder="Select" />
            <RHFInput name="qualification" control={control} label="Qualification of applicant" placeholder="Select" />
            <RHFInput name="location" control={control} label="Location" placeholder="Select" />
            <RHFSelect name="gender" collection={gender} control={control} label="Gender" placeholder="Select" />
            <RHFInput name="vacancies" control={control} label="Vacancies" placeholder="Select" />
            <RHFInput name="status" control={control} label="Status" placeholder="Select" />

        </form>
        <HStack className=" place-self-end  py-4">
            <Button variant="ghost" disabled children='Cancel' />
            <Button variant="primary" children='Submit' />
        </HStack>

    </Flex>
    )
}

export default NewApplications

const jobRequest = createListCollection({
    items: [
        { label: 'Maintance Supervisor', value: 'Maintance Supervisor', department: 'Electrical', status: 'Open', location: 'Kano', gender: 'Both' },
        { label: 'Mill Electrical Engineer', value: 'Mill Electrical Engineer', department: 'Electrical', status: 'Open', location: 'Kano', gender: 'Both' },
        { label: 'Area Sales Representative, Ikeja', value: 'Area Sales Representative, Ikeja', department: 'Sales', status: 'Open', location: 'Kano', gender: 'Both' },
    ],
})


const gender = createListCollection({
    items: [
        { label: 'Male', value: 'Male' },
        { label: 'Female', value: 'Female' },
        { label: 'Both', value: 'Both' },
    ]
})
