import { PageTitle } from "@/components/ui/page-title"
import { Button } from "@/components/ui/button"
import { Divider } from "@/components/ui/divider"
import { FileUploadInput } from "@/components/ui/file-upload"
import { RHFInput } from "@/components/ui/rhf-fields/rhf-fields"
import { StepProps } from "@/utils/model"
import { Box, Flex, Stack, Text } from "@chakra-ui/react"
import { useForm } from "react-hook-form"
import { BankDetailsFormData } from "@/schemas/onboarding"
import { uploadBankingInfo } from "@/services/onboarding"
import { useMutation } from "@tanstack/react-query"
import { showErrorToast, showSuccessToast } from "@/components/ui/toast"
import { formatErrorMessage } from "@/utils/lib"

export const BankDetails = ({ goBack, goNext }: StepProps) => {
  const { control, handleSubmit } = useForm<BankDetailsFormData>()

  const mutation = useMutation({
    mutationFn: async (data: BankDetailsFormData) => uploadBankingInfo(data),
    onSuccess: () => {
      showSuccessToast("Banking info uploaded successfully!");
      goNext?.();
    },
    onError: (error: any) => {
      showErrorToast(formatErrorMessage(error));
    }
  })

  const onSubmit = (data: BankDetailsFormData) => {
    mutation.mutate(data)
  }

  return (
    <Box bg='white'>
      <PageTitle title='Employee Bank and Regulatory Deduction Details' subText="Information will remain confidential and used for administrative purposes." fontWeight='medium' />
      <Divider />
      <form onSubmit={handleSubmit(onSubmit)}>
        <Flex justify='space-between'>
          <Text className='text-dark font-semibold text-sm'>Bank Information</Text>
          <Stack gap={2}>
            <RHFInput name='bankName' control={control} width='500px' label='Bank Name' orientation="vertical" />
            <RHFInput name='accountNumber' control={control} width='500px' label='Bank Account Number' orientation="vertical" />
            <RHFInput name='sortCode' control={control} width='500px' label='Bank Sort Code' orientation="vertical" />
          </Stack>
        </Flex>
        <Divider />
        <Flex justify='space-between'>
          <Text className='text-dark font-semibold text-sm'>Pension Fund Administrator</Text>
          <Stack gap={2}>
            <RHFInput name='pensionFundAccountName' control={control} width='500px' label='PFA Account Name' orientation="vertical" />
            <RHFInput name='pensionFundAccountNumber' control={control} width='500px' label='PFA Account Number' orientation="vertical" />
          </Stack>
        </Flex>
        <Divider />
        <Flex justify='space-between'>
          <Text className='text-dark font-semibold text-sm'>National Housing Fund Information</Text>
          <Stack gap={2}>
            <RHFInput name='nhfAccountName' control={control} width='500px' label='NHF' orientation="vertical" />
            <RHFInput name='nhfAccountNumber' control={control} width='500px' label='NHF Account Number' orientation="vertical" />
          </Stack>
        </Flex>
        <Divider />
        <Flex justify='space-between'>
          <Text className='text-dark font-semibold text-sm'>Payee Information</Text>
          <Stack gap={2}>
            <RHFInput name='nhfAccountName' control={control} width='500px' label='Name' orientation="vertical" />
            <RHFInput name='nhfAccountNumber' control={control} width='500px' label='Tax Number' orientation="vertical" />
            <RHFInput name='nhfAccountNumber' control={control} width='500px' label='Tax State' orientation="vertical" />
          </Stack>
        </Flex>
        <Divider />
        <Flex justify='space-between'>
          <PageTitle title='Signature' subText="Upload a clear JPEG of your signature." fontSize='14px' spacing={0} />
          <FileUploadInput w='500px' />
        </Flex>
        <Divider />
        <Flex justify='end' gap={3}>
          <Button variant='outline' children='Back' onClick={goBack} />
          <Button children='Next' type='submit' disabled={mutation.isPending} loading={mutation.isPending} />
        </Flex>
      </form>
    </Box>
  )
}