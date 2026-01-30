import { RHFNumberInput, RHFSelect, RHFTextarea } from "@/components/ui/rhf-fields/rhf-fields"
import { RequestLeaveFormData } from "@/schemas"
import { leaveType, recruiters } from "@/utils/data"
import { Box, Flex, Image, Text } from "@chakra-ui/react"
import { useForm } from "react-hook-form"

export const RequestLeave = () => {
    const {
        control
    } = useForm<RequestLeaveFormData>()
    return (
        <Box p={6}>
            <Image src="/icons/card-shield.svg" alt="leave" />
            <Text>Request Leave</Text>
            <form>
                <Flex direction={'column'} mt={4} gap={4} >
                    <RHFSelect orientation='vertical' name="leaveType" width={'full'} control={control} collection={leaveType} label="Leave Type" placeholder="Select Leave Type" />
                    <RHFNumberInput name="duration" width={'full'} orientation="vertical" control={control} label="Duration" placeholder="" />
                    <Box>
                        <RHFSelect name="lineManager" control={control} orientation="vertical" avatar collection={recruiters} placeholder="Select Line Manager" label="Line Manager" />
                        <Text mt={1} color={'#475467'} fontSize={'14px'}>Your request goes through your line manager</Text>
                    </Box>
                    <RHFSelect name="reliefOfficer" control={control} orientation="vertical" avatar collection={recruiters} placeholder="Select Relief Officer" label="Relief Officer" />
                    <RHFTextarea name="leaveReason" width={'full'} orientation="vertical" control={control} label="Leave Reason" placeholder="Select Leave Reason" />
                </Flex>
            </form>
        </Box>
    )
}