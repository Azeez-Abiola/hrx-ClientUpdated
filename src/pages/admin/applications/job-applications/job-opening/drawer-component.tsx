import { Button } from "@/components/ui/button"
import { Divider } from "@/components/ui/divider"
import { Applicant } from "@/utils/model"
import { Box, Flex, Image, Text, HStack, IconButton } from "@chakra-ui/react"
import { BiSolidChevronsRight } from "react-icons/bi"
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6"
import { FiEdit } from "react-icons/fi"
import { RHFInput } from "@/components/ui/rhf-fields/rhf-fields"
import { ApplicantDrawerFormData } from "@/schemas"
import { useForm } from "react-hook-form"

interface DrawerItemProps {
    row: Applicant
}

export const ApplicationSideDrawer = ({ row }: DrawerItemProps) => {
    const { control } = useForm<ApplicantDrawerFormData>()
    const candidate = row
    return (<>
        <HStack justifyContent={'space-between'}>
            <HStack>
                <IconButton bg={'#F9FAFB'} variant='outline' size='sm' color={'#98A2B3'}>
                    <BiSolidChevronsRight color="#98A2B3" />
                </IconButton>
                <Divider bg={'#E8ECF0'} color={'red'} w={'2px'} h={'28px'} orientation="vertical" />
                <IconButton bg={'#F9FAFB'} variant='outline' size='sm' color={'#98A2B3'} > <FaArrowLeft color="#98A2B3" className="!text-[#98A2B3]" /> </IconButton>
                <IconButton bg={'#F9FAFB'} variant='outline' size='sm' color={'#98A2B3'} > <FaArrowRight color="#98A2B3" /> </IconButton>
            </HStack>
            <Flex mr={14} gap={2}>
                <Button variant="primary" >Call for Interview</Button>
                <Button icon={<FiEdit />} variant='outline'>Edit</Button></Flex></HStack>
        <Divider my={2} />
        <form className='mt-4'>
            <Flex p={2}>
                <Text color='#344054' w={'176px'} fontWeight={'medium'}>Applicant Name</Text>
                <Flex w={'70%'} fontSize={'14px'} border={'1px solid #D0D5DD'} alignItems={'center'} bg={'#F9FAFB'} rounded={'8px'} padding={'10px 16px'}>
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
            <RHFInput name='qualification' control={control} width={'70%'} label="Qualification Type" labelWidth={'176px'} readOnly value={candidate.qualification} />
            <Divider />
            <RHFInput name='jobOverview' control={control} width={'70%'} label="Job Overview" labelWidth={'176px'} readOnly value={candidate.qualification} type='number' />
            <Divider />
            <RHFInput name='linkedin' control={control} width={'70%'} label="Linkedin" labelWidth={'176px'} readOnly value={`linkedin/${candidate.name.toLowerCase()}`} />
            <Divider />
            <RHFInput name='gender' control={control} width={'70%'} label="Gender" labelWidth={'176px'} readOnly value={candidate.gender} />
            <Divider />
            <RHFInput name='age' control={control} width={'70%'} label="Age" labelWidth={'176px'} readOnly value={candidate.age} />
            <Divider />
            <RHFInput name='dateOfBirth' control={control} width={'70%'} label="Date of Birth" labelWidth={'176px'} readOnly value={candidate.dueDate} />
            <Divider />
            <RHFInput name='nationality' control={control} width={'70%'} label="Nationality" labelWidth={'176px'} readOnly value={'Nigerian'} />
            <Divider />
            <RHFInput name='yearsOfExperience' control={control} width={'70%'} label="Years of Experience" labelWidth={'176px'} readOnly value={candidate.experience} />
            <Divider />
            <RHFInput name='expectedIncome' control={control} width={'70%'} label="Expected Income" labelWidth={'176px'} value={'100,000'} readOnly />
            <Divider />
            <RHFInput name='interviewDate' control={control} width={'70%'} label="Interview Date" labelWidth={'176px'} readOnly value={candidate.dueDate} />
            <Divider />
        </form>
    </>)
}