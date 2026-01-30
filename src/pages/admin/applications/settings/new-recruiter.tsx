
import { Button } from "@/components/ui/button"
import { Divider } from "@/components/ui/divider"
import { FileUploadInput } from "@/components/ui/file-upload"
import { RHFInput } from "@/components/ui/rhf-fields/rhf-fields"
import { RecruiterFormData } from "@/schemas"
import { Flex, HStack, IconButton, Text } from "@chakra-ui/react"
import { useForm } from "react-hook-form"
import { FiChevronsRight } from "react-icons/fi"

export const NewRecruiter = () => {
    const { control } = useForm<RecruiterFormData>()
    return (
        <>
            <Flex alignItems={'center'} justifyContent={'space-between'} w={'60%'}>
                <IconButton bg={'#F9FAFB'} variant='outline' size='sm' color={'#98A2B3'} ><FiChevronsRight color="#98A2B3" /> </IconButton>
                <Text font={'18px'} fontWeight={'medium'}> Add Recruiter</Text>
            </Flex >
            <Divider />
            <form>
                <RHFInput name="firstName" control={control} labelWidth={'176px'} width={'70%'} label="First Name" placeholder="Enter First Name" />
                <Divider />
                <RHFInput name="lastName" control={control} labelWidth={'176px'} width={'70%'} label="Last Name" placeholder="Enter Last Name" />
                <Divider />
                <RHFInput name="email" control={control} labelWidth={'176px'} width={'70%'} label="Email" placeholder="Enter Email" />
                <Divider />
                <RHFInput name="phoneNumber" control={control} labelWidth={'176px'} width={'70%'} label="Phone Number" placeholder="Enter Phone Number" />
                <Divider />
                <FileUploadInput labelWidth={'246px'} label="Photo" />
            </form>
            <HStack placeSelf={'flex-end'} w={'100%'} mt={'24px'}>
                <Button size="lg" variant='outline' onClick={() => window.history.back()} >Cancel</Button>
                <Button size="lg" variant='primary'>Submit</Button>
            </HStack>

        </>
    )
}