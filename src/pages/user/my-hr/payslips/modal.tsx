import { Button } from "@/components/ui/button"
import { FileUploadInput } from "@/components/ui/file-upload"
import { PageTitle } from "@/components/ui/page-title"
import { RHFSelect, RHFTextarea } from "@/components/ui/rhf-fields/rhf-fields"
import { UpdateInvoiceFormData } from "@/schemas"
import { Box, createListCollection, Flex, HStack, Image } from "@chakra-ui/react"
import { useForm } from "react-hook-form"

export const PayslipRequest = () => {
    const {
        control
    } = useForm<UpdateInvoiceFormData>()
    return (
        <Box p={6}>
            <Image src='/icons/card-shield.svg' alt='leave' />
            <PageTitle title='Payslip Request' mt={4} mb={4} fontSize={'18px'} />
            <form>
                <Flex direction={'column'} gap={4}>
                    <RHFSelect orientation='vertical' name="notifyFinance" avatar control={control} collection={FinanceOfficials} label="Notify Finance" placeholder="Select Finance Officer" />
                    <FileUploadInput orientation="vertical" />
                    <RHFTextarea name="comments" orientation="vertical" control={control} label="Comments" placeholder="Say something..." />
                    <HStack mt={2}>
                        <Button className='w-full' variant={'outline'} children={'Cancel'} />
                        <Button className='w-full' type='submit' variant='purple' children={'Submit Request'} />
                    </HStack>
                </Flex>
            </form>
        </Box>
    )
}

const FinanceOfficials = createListCollection({
    items: [
        { label: 'John Doe', value: 'john-doe', avatar: '/images/teni.png' },
        { label: 'Jane Doe', value: 'jane-doe', avatar: '/images/temara.png' },
        { label: 'Anthony', value: 'anthonio', avatar: '/images/anthony.png' },
    ]
})