import { PageTitle } from "@/components/common/page-title"
import { Button } from "@/components/ui/button"
import { Breadcrumb, Field, Flex, HStack } from "@chakra-ui/react"
import { BsHouse } from "react-icons/bs"
import useForm from 'react-hook-form'
import type { ApplicationFormData } from "@/components/schemas"

const NewApplications = () => {
    const {
        control,
        register,
        reset
    } = useForm<ApplicationFormData>({ defaultValues: })

    return <>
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
        <Field.Root>

        </Field.Root>

    </>
}

export default NewApplications