import { PageTitle } from "@/components/ui/page-title"
import { Button } from "@/components/ui/button"
import { Divider } from "@/components/ui/divider"
import { PageBreadcrumb } from "@/components/ui/page-breadcrumb"
import { PageTitle } from "@/components/ui/page-title"
import { RHFInput, RHFNumberInput, RHFSelect } from "@/components/ui/rhf-fields"
import { AssessmentFormData } from "@/schemas"
import { applications, recruiters, roleData } from "@/utils/data"
import { createListCollection, Flex, HStack } from "@chakra-ui/react"
import { useForm } from "react-hook-form"
import { BsPlus } from "react-icons/bs"
import { useNavigate } from "react-router-dom"

export const NewAssessment = () => {
    const navigate = useNavigate()
    const {
        control
    } = useForm<AssessmentFormData>()
    return (
        <>
            <PageBreadcrumb mb={5} items={[{ label: 'Assessments', to: '/admin/applications/assessments' }, { label: 'Create Assessment', isCurrent: true }]} />
            <PageTitle title='Create Assessment' />
            <Divider />
            <HStack justifyContent={'space-between'}>
                <PageTitle fontSize={'18px'} title="Assessment Details" />
                <Flex gapX={2}>
                    <Button onClick={() => window.history.back()} variant="ghost">Cancel</Button>
                    <Button variant='primary' >Submit</Button>
                </Flex>
            </HStack>
            <form>
                <RHFSelect name="jobRole" control={control} width={'50%'} labelWidth={'280px'} collection={roleData} label="Job Role" placeholder="Select Job Role" />
                <Divider />
                <RHFSelect name="panelist" avatar multiple control={control} width={'50%'} labelWidth={'280px'} collection={recruiters} label="Assign Panelist" placeholder="Select Panelist" />
                <Divider />
                <RHFSelect name="candidate" avatar multiple control={control} width={'50%'} labelWidth={'280px'} collection={applications} label="Assign Candidates" placeholder="Select Candidates" />
                <Divider />
                <RHFSelect name="interviewStage" control={control} width={'50%'} labelWidth={'280px'} collection={interviewStage} label="Interview Stage" placeholder="Select Interview Stage" />
                <Divider />
                <RHFInput name="candidateEmail" control={control} width={'50%'} labelWidth={'280px'} label="Candidate Email" placeholder="Enter Candidate Email" />
                <Divider />
                <RHFSelect name="technicalSkill" control={control} width={'50%'} labelWidth={'280px'} collection={rating} label="Technical Knowledge & Skills" placeholder="Select Technical Skills" />
                <Divider />
                <RHFSelect name="businessFinancials" control={control} width={'50%'} labelWidth={'280px'} collection={rating} label="Business Financials" placeholder="Select Business Financials" />
                <Divider />
                <RHFSelect name="relationship" control={control} width={'50%'} labelWidth={'280px'} collection={rating} label="Relationship" placeholder="Select Relationship" />
                <Divider />
                <RHFSelect name="leadership" control={control} width={'50%'} labelWidth={'280px'} collection={rating} label="Leadership" placeholder="Select Leadership" />
                <Divider />
                <RHFNumberInput name="overallRating" control={control} width={'50%'} labelWidth={'280px'} label="Overall Rating" placeholder="Enter Overall Rating" />
                <HStack className="relative mt-4 justify-center w-full">
                    <Divider />
                    <Button variant='outline' className="self-center place-self-center w-[120px] " icon={<BsPlus />} >Add Field</Button>
                    <Divider />
                </HStack>
            </form>
        </>
    )
}

const rating = createListCollection({
    items: [
        { value: 'excellent', label: 'Excellent' },
        { value: 'good', label: 'Good' },
        { value: 'fair', label: 'Fair' },
        { value: 'poor', label: 'Poor' },
        { value: 'bad', label: 'Bad' },
    ]
})

const interviewStage = createListCollection({
    items: [
        { label: 'New Applicants', value: 'new-applicants' },
        { label: 'Invited Applicants', value: 'invited-applicants' },
        { label: 'Recruitment Requests', value: 'recruitment-requests' },
    ],
})