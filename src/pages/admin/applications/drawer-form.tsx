import { Divider } from "@/components/ui/divider";
import { RHFInput } from "@/components/ui/rhf-fields";
import { DrawerFormData } from "@/schemas";
import { useForm } from "react-hook-form";
import { data } from "@/utils/data";
import { Box, Flex, HStack, IconButton, Image, Text } from "@chakra-ui/react";
import { FiChevronsRight, FiArrowLeft, FiArrowRight } from "react-icons/fi";

export const DrawerForm = () => {
    const candidate = data[0]
    const { control } = useForm<DrawerFormData>();
    return (
        <>
            <Flex justifyContent={'space-between'} mb={8} alignContent={'center'} borderBottom={'1px solid #EAECF0'} py={'1rem'}>
                <HStack>
                    <IconButton bg={'#F9FAFB'} variant='outline' size='sm' color={'#98A2B3'} >
                        <FiChevronsRight color="#98A2B3" />
                    </IconButton>
                    <Divider bg={'#E8ECF0'} color={'red'} w={'2px'} h={'28px'} orientation="vertical" />
                    <IconButton bg={'#F9FAFB'} variant='outline' size='sm' color={'#98A2B3'} > <FiArrowLeft color="#98A2B3" /> </IconButton>
                    <IconButton bg={'#F9FAFB'} variant='outline' size='sm' color={'#98A2B3'} > <FiArrowRight color="#98A2B3" /> </IconButton>
                </HStack>
            </Flex>
            <form >
                <Flex p={2}>
                    <Text color='#344054' fontWeight={'medium'}>Full Name</Text>
                    <Flex w={'90%'} fontSize={'14px'} border={'1px solid #D0D5DD'} alignItems={'center'} bg={'#F9FAFB'} rounded={'8px'} padding={'10px 16px'}>
                        <Image src={candidate.image} className="size-[40px] mr-[12px]" />
                        <Box>
                            <Text fontWeight={'medium'} className=" text-[14px] text-[#101828]">{candidate.name}</Text>
                            <Text color={'#475467'}>ID-0345</Text>
                        </Box>
                    </Flex>
                </Flex>
                <Divider />
                <RHFInput name="email" control={control} width={'70%'} label="Email" readOnly value={candidate.email} />
                <Divider />
                <RHFInput name="phoneNumber" control={control} width={'70%'} label="Phone Number" readOnly value={candidate.phoneNumber} />
                <Divider />
                <RHFInput name="postionTitle" control={control} width={'70%'} label="Position Title" readOnly value={candidate.position} />
                <Divider />
                <RHFInput name="startDateTime" control={control} width={'70%'} label="Start Date and Time" readOnly value={'startDate' in candidate && candidate.startDate} />
                <Divider />
                <RHFInput name="expectedCompletedDate" control={control} width={'70%'} label="Expected Completed Date" readOnly value={'dueDate' in candidate && candidate.dueDate} />
                <Divider />
                <RHFInput name="experienceLevel" control={control} width={'70%'} label="Experience Level" readOnly value={'experience' in candidate && candidate.experience} />
                <Divider />
                <RHFInput name="qualification" control={control} width={'70%'} label="Qualification" readOnly value={'qualification' in candidate && candidate.qualification} />
                <Divider />
                <RHFInput name="requiredSkill" control={control} width={'70%'} label="Required Skill" readOnly value={'requiredSkills' in candidate && candidate.requiredSkills} />
                <Divider />
                <RHFInput name="dateCreated" control={control} width={'70%'} label="Date Created" readOnly value={'joined' in candidate && candidate.joined} />
                <Divider />
                <RHFInput name="interviewAssessmentForm" control={control} width={'70%'} label="Interview Assessment Form" readOnly />
                <Divider />
                <RHFInput name="lineManager" control={control} width={'70%'} label="Line Manager" readOnly value={'lineManager' in candidate && candidate.lineManager} />
                <Divider />
                <RHFInput name="budget" control={control} width={'70%'} label="Budget" readOnly />
                <Divider />
                <RHFInput name="comments" control={control} width={'70%'} label="Comments" readOnly />
            </form>
        </>
    )
}