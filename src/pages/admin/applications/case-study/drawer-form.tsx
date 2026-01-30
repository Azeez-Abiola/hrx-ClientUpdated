import { Divider } from "@/components/ui/divider"
import { RHFInput } from "@/components/ui/rhf-fields/rhf-fields"
import { CaseStudyFormData } from "@/schemas"
import { Box, Flex, HStack, IconButton, Image, Text } from "@chakra-ui/react"
import { useForm } from "react-hook-form"
import FileType from '/icons/pdf.png';
import { FiArrowLeft, FiArrowRight, FiChevronsRight } from "react-icons/fi"
import { Applicant } from "@/utils/model"

interface DrawerItemProps {
    row: Applicant
}

export const CaseStudyDrawer = ({ row }: DrawerItemProps) => {
    const { control } = useForm<CaseStudyFormData>()
    const candidate = row

    return (
        <>
            <Flex justifyContent={'space-between'} mb={8} alignContent={'center'} borderBottom={'1px solid #EAECF0'} py={'1rem'}>
                <HStack>
                    <IconButton bg={'#F9FAFB'} variant='outline' size='sm' color={'#98A2B3'} ><FiChevronsRight color="#98A2B3" /> </IconButton>
                    <Divider bg={'#E8ECF0'} color={'red'} w={'2px'} h={'28px'} orientation="vertical" />
                    <IconButton bg={'#F9FAFB'} variant='outline' size='sm' color={'#98A2B3'} > <FiArrowLeft color="#98A2B3" /> </IconButton>
                    <IconButton bg={'#F9FAFB'} variant='outline' size='sm' color={'#98A2B3'} > <FiArrowRight color="#98A2B3" /> </IconButton>
                </HStack>
            </Flex>
            <form>
                <RHFInput control={control} name="role" width={'70%'} label="Role" labelWidth={'176px'} placeholder="Select Roles" readOnly value={'role' in candidate && candidate.role} />
                <Divider />
                <Flex py={2}>
                    <Text color='#344054' w={'180px'} fontWeight={'medium'}>Applicant Name</Text>
                    <Flex w={'70%'} fontSize={'14px'} border={'1px solid #D0D5DD'} alignItems={'center'} bg={'#F9FAFB'} rounded={'8px'} padding={'10px 16px'}>
                        <Image src={candidate.image} className="size-[40px] mr-[12px]" />
                        <Box>
                            <Text fontWeight={'medium'} className=" text-[14px] text-[#101828]">{candidate.name}</Text>
                            <Text color={'#475467'}>ID-0345</Text></Box>
                    </Flex>
                </Flex>
                <Divider />
                <RHFInput control={control} name="department" width={'70%'} label="Department" labelWidth={'176px'} placeholder="Select Department" readOnly value={'department' in candidate && candidate.department} />
                <Divider />
                <RHFInput name="applicationStage" control={control} width={'70%'} label="Application Stage" labelWidth={'176px'} placeholder="Select Application Stage" readOnly value={'status' in candidate && candidate.status} />
                <Divider />
                <RHFInput name="recruiter" control={control} width={'70%'} label="Recruiter" labelWidth={'176px'} placeholder="Select Recruiter" readOnly value={'recruiter' in candidate && candidate.recruiter} />
                <Divider />
                <RHFInput name="duration" control={control} width={'70%'} label="Duration" labelWidth={'176px'} placeholder="Enter Duration" readOnly value={'duration' in candidate && candidate.duration} />
                <Divider />
                <RHFInput name="dueDate" control={control} width={'70%'} label="Due Date" labelWidth={'176px'} placeholder="Enter Due Date" readOnly value={'dueDate' in candidate && candidate.dueDate} />
                <Divider />
                <Flex py={2}>
                    <Text color='#344054' w={'180px'} fontWeight={'medium'}>Case Study</Text>
                    <Flex w={'70%'} fontSize={'14px'} border={'1px solid #D0D5DD'} alignItems={'center'} bg={'#F9FAFB'} rounded={'8px'} padding={'10px 16px'}>
                        <HStack bg={'#EAECF0'} px={'12px'} py={'4px'} rounded={'16px'} gap={2}>
                            <Image src={FileType} boxSize='20px' />
                            <Text fontSize={'12px'}>{'caseStudy' in candidate && candidate.caseStudy}</Text>
                        </HStack> </Flex>
                </Flex>

                <Divider />
                <RHFInput name="submitedDate" control={control} width={'70%'} label="Submited on" labelWidth={'176px'} placeholder="Enter Submited Date" readOnly value={'joined' in candidate && candidate.joined} />
                <Divider />
                <Flex py={2}>
                    <Text color='#344054' w={'180px'} fontWeight={'medium'} mr={2}>Submision</Text>
                    <Flex w={'70%'} fontSize={'14px'} border={'1px solid #D0D5DD'} alignItems={'center'} bg={'#F9FAFB'} rounded={'8px'} padding={'10px 16px'}>
                        <HStack bg={'#EAECF0'} px={'12px'} py={'4px'} rounded={'16px'} gap={2}>
                            <Image src={FileType} boxSize='20px' />
                            <Text fontSize={'12px'}>{'caseStudy' in candidate && candidate.caseStudy}</Text>
                        </HStack> </Flex>
                </Flex>


            </form>
        </>
    )
}