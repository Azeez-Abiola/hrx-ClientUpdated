import { PageTitle } from "@/components/common/page-title"
import { Button } from "@/components/ui/button"
import { Breadcrumb, createListCollection, Field, Flex, HStack, Input, Portal, Select, Text } from "@chakra-ui/react"
import { BsHouse } from "react-icons/bs"
import { useForm, Controller } from 'react-hook-form'
import type { ApplicationFormData } from "@/components/schemas"
import { useState } from "react"

const NewApplications = () => {
    const {
        control,
        register,
    } = useForm<ApplicationFormData>({
        defaultValues: {
            gender: []
        }
    })
    const [department, setDepartment] = useState('')

    return (<>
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
            <Controller
                control={control}
                name="jobTitle"
                render={({ field }) => (
                    <HStack> <Text >Job Title
                        <Text>Select from the requirement requests</Text>
                    </Text>
                        <Select.Root {...register('jobTitle')} bg={'#fff'} display={'flex'} collection={jobRequest}>
                            <Select.HiddenSelect />
                            <Select.Control>
                                <Select.Trigger>
                                    <Select.ValueText placeholder="Select" />
                                </Select.Trigger>
                                <Select.IndicatorGroup>
                                    <Select.Indicator />
                                </Select.IndicatorGroup>
                            </Select.Control>
                            <Portal>
                                <Select.Positioner>
                                    <Select.Content bg={'white'}>
                                        {jobRequest.items.map((item) => (
                                            <Select.Item item={item} key={item.value} >
                                                <Select.ItemText onClick={() => setDepartment(item.department)}>{item.label}</Select.ItemText>
                                                <Select.ItemIndicator />
                                            </Select.Item>
                                        ))}
                                    </Select.Content>
                                </Select.Positioner>
                            </Portal>
                        </Select.Root>
                    </HStack>
                )}
            />
            <Field.Root >
                <Field.Label>Department<Input {...register('department')} value={department} /></Field.Label>

            </Field.Root>
        </form>

    </>)
}

export default NewApplications

const jobRequest = createListCollection({
    items: [
        { label: 'Maintance Supervisor', value: 'Maintance Supervisor', department: 'Electrical' },
        { label: 'Mill Electrical Engineer', value: 'Mill Electrical Engineer', department: 'Electrical' },
        { label: 'Area Sales Representative, Ikeja', value: 'Area Sales Representative, Ikeja', department: 'Sales' },
    ]

})