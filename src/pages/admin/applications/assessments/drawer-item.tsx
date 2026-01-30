import { Divider } from "@/components/ui/divider"
import { RHFInput } from "@/components/ui/rhf-fields/rhf-fields"
import { ApplicantDrawerFormData } from "@/schemas"
import { Applicant } from "@/utils/model"
import { Box, Flex, Image, Text } from "@chakra-ui/react"
import { useForm } from "react-hook-form"

interface DrawerItemProps {
    row: Applicant
}

export const DrawerItem = ({ row }: DrawerItemProps) => {
    const { control } = useForm<ApplicantDrawerFormData>()
    const candidate = row
    return (
        <> <form className='mt-4'>
            <Flex p={2}>
                <Text color='#344054' fontWeight={'medium'}>Applicant Name</Text>
                <Flex w={'90%'} fontSize={'14px'} border={'1px solid #D0D5DD'} alignItems={'center'} bg={'#F9FAFB'} rounded={'8px'} padding={'10px 16px'}>
                    <Image src={candidate.image} className="size-[40px] mr-[12px]" />
                    <Box>
                        <Text fontWeight={'medium'} className=" text-[14px] text-[#101828]">{candidate.name}</Text>
                        <Text color={'#475467'}>ID-0345</Text>
                    </Box>
                </Flex>
            </Flex>
            <Divider />
            <RHFInput name='role' control={control} width={'70%'} label="Job Role" labelWidth={'176px'} readOnly value={candidate.role} />
            <Divider />
            <RHFInput name='qualification' control={control} width={'70%'} label="Phone Number" readOnly value={candidate.qualification} />
            <Divider />
            <RHFInput name='linkedin' control={control} width={'70%'} label="Position Title" readOnly value={`linkedin/${candidate.name.toLowerCase()}`} />
            <Divider />
            <RHFInput name='gender' control={control} width={'70%'} label="Start Date and Time" readOnly value={candidate.gender} />
            <Divider />
            <RHFInput name='age' control={control} width={'70%'} label="Expected Completed Date" readOnly value={candidate.age} />
            <Divider />
            <RHFInput name='dateOfBirth' control={control} width={'70%'} label="Experience Level" readOnly value={candidate.dueDate} />
            <Divider />
            <RHFInput name="qualification" control={control} width={'70%'} label="Qualification" readOnly value={'qualification' in candidate && candidate.qualification} />
            <Divider />
            <RHFInput name='nationality' control={control} width={'70%'} label="Required Skill" readOnly value={'Nigerian'} />
            <Divider />
            <RHFInput name='yearsOfExperience' control={control} width={'70%'} label="Date Created" readOnly value={candidate.experience} />
            <Divider />
            <RHFInput name='expectedIncome' control={control} width={'70%'} label="Interview Assessment Form" value={'100,000'} readOnly />
            <Divider />
            <RHFInput name='interviewDate' control={control} width={'70%'} label="Line Manager" readOnly value={candidate.dueDate} />
            <Divider />
        </form>
            {row.name}
        </>
    )
}