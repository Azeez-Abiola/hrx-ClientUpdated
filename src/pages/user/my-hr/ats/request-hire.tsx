import { Button } from "@/components/ui/button";
import { Divider } from "@/components/ui/divider";
import { PageBreadcrumb } from "@/components/ui/page-breadcrumb";
import { PageTitle } from "@/components/ui/page-title";
import { RHFInput, RHFSelect, RHFTextarea } from "@/components/ui/rhf-fields/rhf-fields";
import { RequestHireFormData } from "@/schemas";
import { createListCollection, Flex, HStack } from "@chakra-ui/react";
import { useForm } from "react-hook-form";

export default function RequestHire() {
    const {
        control
    } = useForm<RequestHireFormData>()

    return (
        <>
            <PageBreadcrumb items={[{ href: '/user/my-hr/ats', label: 'ATS' }, { isCurrent: true, label: 'Request Hire' }]} />
            <HStack justify={'space-between'}>
                <PageTitle mt={5} title="Request Hire" subText="Request and track your job applications " />
                <Flex gap={2}>
                    <Button variant='outline'>Cancel</Button>
                    <Button variant="primary">Submit Request</Button>
                </Flex>
            </HStack>
            <form>
                <RHFInput name="position" control={control} label="Position" placeholder="Enter Position" labelWidth={'281px'} width={'70%'} />
                <Divider />
                <RHFInput name="jobDescription" control={control} label="Job Description" placeholder="Enter Job Description" labelWidth={'281px'} width={'70%'} />
                <Divider />
                <RHFInput name="experienceLevel" control={control} label="Experience Level" placeholder="Enter Experience Level" labelWidth={'281px'} width={'70%'} />
                <Divider />
                <RHFInput name="requiredSkills" control={control} label="Required Skills" placeholder="Select Required Skills" labelWidth={'281px'} width={'70%'} />
                <Divider />
                <RHFSelect name="vacancies" control={control} label="Vacancies" placeholder="Select Vacancies" labelWidth={'281px'} width={'70%'} collection={vacancies} />
                <Divider />
                <RHFSelect name="qualifications" control={control} label="Qualifications" placeholder="Select Qualifications" labelWidth={'281px'} width={'70%'} collection={qualifications} />
                <Divider />
                <RHFInput name="budget" control={control} description="This amount should cover all number of vacancies" label="Budget" placeholder="Enter Budget" labelWidth={'281px'} width={'70%'} />
                <Divider />
                <RHFInput name="startDate" control={control} label="Duration" description="Turnaround time is 60Days" placeholder="18th June, 2025" labelWidth={'281px'} width={'70%'} />
                <Divider />
                <RHFTextarea name="comments" control={control} label="Comments" placeholder="Say something..." labelWidth={'21px'} width={'70%'} />
                <Divider />
                <Flex placeSelf={'end'} gap={2}>
                    <Button variant='outline'>Cancel</Button>
                    <Button variant="primary">Submit Request</Button>
                </Flex>
            </form>



        </>
    )
}

const vacancies = createListCollection({
    items: [
        { label: '1', value: 1 },
        { label: '2', value: 2 },
        { label: '3', value: 3 },
        { label: '4', value: 4 },
        { label: '5', value: 5 },
    ]
})

const qualifications = createListCollection({
    items: [
        { label: 'Bachelor’s Degree', value: 'bachelor-degree' },
        { label: 'Master’s Degree', value: 'master-degree' },
        { label: 'PhD', value: 'phd' },
    ]
})
/*
const requiredSkill = createListCollection({
   items: [
       { label: 'Sales', value: 'sales' },
       { label: 'Marketing', value: 'marketing' },
   ]
}) */