import { PageTitle } from "@/components/ui/page-title"
import { Button } from "@/components/ui/button"
import { Divider } from "@/components/ui/divider"
import { FileUploadInput } from "@/components/ui/file-upload"
import { RHFInput, RHFSelect } from "@/components/ui/rhf-fields/rhf-fields"
import { ConsentFormFormData } from "@/schemas"
import { Box, Collapsible, createListCollection, Flex, HStack, IconButton, Text } from "@chakra-ui/react"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { BsPlus } from "react-icons/bs"
import { IoChevronDown, IoChevronUp } from "react-icons/io5"

export const ConsentForm = () => {
    const [expanded, setExpanded] = useState(true)
    const {
        control
    } = useForm<ConsentFormFormData>()
    return (
        <Box w={'full'} bg="white" mb={4} rounded="4px" px={12} py={6}>
            <PageTitle title="Bank Details" subText="In search of a Designer with visionary and hands-on leadership experience" />
            <Divider />
            <Box p={4} border={'1px solid #EAECF0'} rounded={'lg'} bg={'#F9FAFB'}>
                <Collapsible.Root open={expanded} onOpenChange={() => setExpanded(!expanded)} defaultOpen>
                    <HStack justifyContent={'space-between'} m={4} mt={0}>
                        <Text>Section A : Person Particulars</Text>
                        <Collapsible.Trigger asChild>
                            <IconButton rounded={'lg'} children={expanded ? <IoChevronUp color="#808080" /> : <IoChevronDown color="#808080" />} border={'1px solid #D0D5DD'} bg={'#F9FAFB'} className="shadow-[0px_1px_2px_0px_#1018280D]  text-2xl size-9" variant={'ghost'} />
                        </Collapsible.Trigger>
                    </HStack>
                    <Collapsible.Content rounded={'lg'} p={5} bg={'white'}>
                        <HStack w={'full'} gapX={5} justifyContent={'start'}>
                            <PageTitle fontSize={'14px'} titleColor="#344054" title="Passport Photo" subText="This will be displayed as the main header" />
                            <FileUploadInput h={'126px'} w={'100%'} />
                        </HStack>
                        <Divider />
                        <RHFInput labelWidth={'280px'} name="surname" control={control} width={'100%'} label="Surname" placeholder="Enter Surname" />
                        <Divider />
                        <RHFInput labelWidth={'280px'} name="otherNames" control={control} width={'100%'} label="Other Names" placeholder="Enter Other Names" />
                        <Divider />
                        <RHFInput labelWidth={'280px'} name="homeAddress" control={control} width={'100%'} label="Home Address" placeholder="Enter Home Address" />
                        <Divider />
                        <RHFInput labelWidth={'280px'} name="telephone" control={control} width={'100%'} label="Telephone" placeholder="Enter Telephone" />
                        <Divider />
                        <RHFInput labelWidth={'280px'} name="email" control={control} width={'100%'} label="Email" placeholder="Enter Email" />
                        <Divider />
                        <RHFSelect labelWidth={'280px'} name="sex" control={control} width={'100%'} collection={sex} label="Sex" placeholder="Select Sex" />
                        <Divider />
                        <RHFInput labelWidth={'280px'} name="age" control={control} width={'100%'} label="Age" placeholder="Enter Age" />
                        <Divider />
                        <RHFInput labelWidth={'280px'} type='date' name="dateOfBirth" control={control} width={'100%'} label="Date of Birth" placeholder="Enter Date of Birth" />
                        <Divider />
                        <RHFInput labelWidth={'280px'} name="nationality" control={control} width={'100%'} label="Nationality" placeholder="Enter Nationality" />
                        <Divider />
                        <RHFInput labelWidth={'280px'} name="stateOfOrigin" control={control} width={'100%'} label="State of Origin" placeholder="Enter State of Origin" />
                        <Divider />
                        <HStack w={'full'} gapX={5} justifyContent={'start'}>
                            <Text w={'440px'} fontSize={'14px'} className="font-semibold text-[#101828]">Marital Status</Text>
                            <Flex direction={'column'} gap={4} w={'full'}>
                                <RHFInput labelWidth={'280px'} name="maritalStatus" orientation="vertical" control={control} width={'100%'} label="Status" placeholder="Enter Marital Status" />
                                <RHFInput labelWidth={'280px'} name="marraigeDate" orientation="vertical" control={control} width={'100%'} label="Date of Marraige" placeholder="Enter Date of Marraige" />
                                <RHFInput labelWidth={'280px'} name="spouseName" orientation="vertical" control={control} width={'100%'} label="Name of Spouse " placeholder="Enter Spouse Name" />
                                <RHFInput labelWidth={'280px'} name="childrenNames" orientation="vertical" control={control} width={'100%'} label="Names of Children (if any)" placeholder="Enter Names of Children" />
                                <Flex className="relative mt-4 justify-center w-full">
                                    <Divider />
                                    <Button variant='outline' className=" absolute top-1 inset-x-auto self-center place-self-center" icon={<BsPlus />} >Add Section</Button>
                                </Flex>
                            </Flex>
                        </HStack>
                        <Divider />
                        <HStack w={'full'} gapX={5} justifyContent={'start'}>
                            <Text w={'440px'} fontSize={'14px'} className="font-semibold text-[#101828]">Next of Kin</Text>
                            <Flex direction={'column'} gap={4} w={'full'}>
                                <RHFInput labelWidth={'280px'} name="nextOfKinName" orientation="vertical" control={control} width={'100%'} label="Name" placeholder="Enter Next of Kin Name" />
                                <RHFSelect labelWidth={'280px'} name="nextOfKinRelationship" orientation="vertical" control={control} collection={relationship} width={'100%'} label="Relationship" placeholder="Enter Relationship" />
                                <RHFInput labelWidth={'280px'} type="date" name="nextOfKinDateOfBirth" orientation="vertical" control={control} width={'100%'} label="Date of Birth" placeholder="Enter Date of Birth" />
                                <RHFInput labelWidth={'280px'} name="nextOfKinContact" orientation="vertical" control={control} width={'100%'} label="Contact" placeholder="Enter Contact" />
                                <RHFInput labelWidth={'280px'} name="nextOfKinAddress" orientation="vertical" control={control} width={'100%'} label="Address" placeholder="Enter Address" />
                                <Flex className="relative mt-4 justify-center w-full">
                                    <Divider />
                                    <Button variant='outline' className=" absolute top-1 inset-x-auto self-center place-self-center" icon={<BsPlus />} >Add Section</Button>
                                </Flex>
                            </Flex>
                        </HStack>


                    </Collapsible.Content>
                </Collapsible.Root>
            </Box>

        </Box>

    )
}

const sex = createListCollection({
    items: [
        { label: 'Male', value: 'male' },
        { label: 'Female', value: 'female' },
    ]
})

const relationship = createListCollection({
    items: [
        { label: 'Father', value: 'Father' },
        { label: 'Mother', value: 'Mother' },
        { label: 'Brother', value: 'Brother' },
        { label: 'Sister', value: 'Sister' },
        { label: 'Uncle', value: 'Uncle' },
        { label: 'Aunt', value: 'Aunt' },
        { label: 'Grandfather', value: 'Grandfather' },
        { label: 'Grandmother', value: 'Grandmother' },
    ]
})