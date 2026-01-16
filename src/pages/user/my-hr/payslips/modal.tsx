import { RHFNumberInput, RHFSelect, RHFTextarea } from "@/components/ui/rhf-fields"
import { RequestLeaveFormData } from "@/schemas"
import { leaveType, recruiters } from "@/utils/data"
import { Box, Image, Text } from "@chakra-ui/react"
import { useForm } from "react-hook-form"

export const UpdateAccount = () => {
    const {
        control
    } = useForm<RequestLeaveFormData>()
    return (
        <Box p={6}>
            <Image src="/icons/card-shield.svg" alt="leave" />
            <Text>Request Leave</Text>
            <form>
                <RHFSelect orientation='vertical' name="leaveType" control={control} collection={leaveType} label="Leave Type" placeholder="Select Leave Type" />
                <RHFNumberInput name="duration" width={'full'} orientation="vertical" control={control} label="Duration" placeholder="" />
                <Box></Box>
                <RHFSelect name="reliefOfficer" control={control} orientation="vertical" avatar collection={recruiters} placeholder="Select Relief Officer" label="Relief Officer" />
                <RHFTextarea name="leaveReason" orientation="vertical" control={control} label="Leave Reason" placeholder="Select Leave Reason" />
            </form>
        </Box>
    )
}