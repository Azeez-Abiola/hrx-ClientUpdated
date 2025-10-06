import { PageTitle } from "@/components/common/page-title"
import { RHFInput } from "@/components/ui/rhf-fields"
import type { ApplicationFormData } from "@/schemas"
import { useForm } from "react-hook-form"
import { Flex, HStack, Stack } from "@chakra-ui/react"
import { FiEdit } from "react-icons/fi"
import { Button } from "@/components/ui/button"
import { LuTrash2 } from "react-icons/lu"

export const JobDetails = () => {
    const {
        control,
    } = useForm<ApplicationFormData>({
    })
    return (
        <>
            <Flex justifyContent={'space-between'} alignContent={'center'} borderBlock={'1px solid #EAECF0'} py={'1rem'}>
                <PageTitle title="Job Details" fontSize={'18px'} />
                <HStack>
                    <Button variant="ghost" icon={<FiEdit />} >
                        Edit
                    </Button>
                    <Button variant="ghost" icon={<LuTrash2 />} children='Delete' />
                </HStack>
            </Flex>
            <Stack gap={4} my={4}>
                <RHFInput name="jobTitle" control={control} readOnly value={roles.title} label="Job Title" />
                <RHFInput name="department" control={control} readOnly value={roles.department} label="Department" />
                <RHFInput name="location" control={control} readOnly value={roles.location} label="Location" />
                <RHFInput name="gender" control={control} readOnly value={roles.gender} label="Gender" />
                <RHFInput name="status" control={control} readOnly value={roles.status} label="Status" />
            </Stack>
        </>
    )
}

const roles =
{
    title: 'Maintenance Supervisor (Electrical)',
    department: 'Operations',
    description: 'Carry out maintenance of all electrical and automated equipments and their controls while ensuring high equipment relaibility, high product quality, zero safety.',
    location: 'Kano',
    gender: 'Both',
    status: 'Open'

}

