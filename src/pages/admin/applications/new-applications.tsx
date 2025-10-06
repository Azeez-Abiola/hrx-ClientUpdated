import { PageTitle } from "@/components/common/page-title"
import { Button } from "@/components/ui/button"
import { Breadcrumb, createListCollection, Flex, HStack } from "@chakra-ui/react"
import { BsHouse } from "react-icons/bs"
import { useForm } from 'react-hook-form'
import type { ApplicationFormData } from "@/schemas/index"
import { RHFInput, RHFSelect } from "@/components/ui/rhf-fields"

const NewApplications = () => {
    const {
        control,
    } = useForm<ApplicationFormData>({
        defaultValues: {
            gender: []
        }
    })

    return (<Flex flexDirection={'column'} p={'2rem'}>
        <Breadcrumb.Root>
            <Breadcrumb.List>
                <Breadcrumb.Item><Breadcrumb.Link><BsHouse /></Breadcrumb.Link></Breadcrumb.Item>
                <Breadcrumb.Separator />
                <Breadcrumb.Item><Breadcrumb.Link>Job Applications</Breadcrumb.Link></Breadcrumb.Item>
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
            <RHFInput name="department" control={control} label="Department" value={jobRequest.items.} />

        </form>

    </Flex>)
}

export default NewApplications

const jobRequest = createListCollection({
    items: [
        { label: 'Maintance Supervisor', value: 'Maintance Supervisor', department: 'Electrical' },
        { label: 'Mill Electrical Engineer', value: 'Mill Electrical Engineer', department: 'Electrical' },
        { label: 'Area Sales Representative, Ikeja', value: 'Area Sales Representative, Ikeja', department: 'Sales' },
    ]

})