import { PageTitle } from "@/components/common/page-title"
import { RHFInput } from "@/components/ui/rhf-fields"
import type { ApplicationFormData } from "@/schemas"
import { useForm } from "react-hook-form"
import { Textarea } from "@chakra-ui/react"

export const JobDetails = () => {
    const {
        control,
    } = useForm<ApplicationFormData>({
        defaultValues: {
            gender: []
        }
    })
    return (
        <>
            <PageTitle title="Job Details" />
            <form>
                <label>
                    <span>Job Description</span>
                    <Textarea value={roles.description} readOnly />
                </label>
                <label>
                    <RHFInput name="department" control={control} readOnly value={roles.department} label="Department" />
                </label>
            </form>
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

