import { Flex, HStack, Text } from "@chakra-ui/react"
import { DataConsentDisclosure } from "@/components/collection/disclosures"
import { EmployeeDataItem } from "@/components/collection/employee-data-item"
import { PageTitle } from "@/components/ui/page-title"
import { Button } from "@/components/ui/button"
import { Divider } from "@/components/ui/divider"
import { FileUploadInput } from "@/components/ui/file-upload"
import { StepProps } from "@/utils/model"
import { useState } from "react"
import { useMutation } from "@tanstack/react-query"
import { showErrorToast, showSuccessToast } from "@/components/ui/toast"
import { uploadDataConsent } from "@/services/onboarding"
import { formatErrorMessage } from "@/utils/lib"
import { useForm } from "react-hook-form"

export const DataConsentForm = ({ goBack, goNext }: StepProps) => {
  const [signature, setSignature] = useState<File | null>(null)
  const { handleSubmit } = useForm()

  const mutation = useMutation({
    mutationFn: async (data: FormData) => {
      if (!signature) return null
      data.append('signature', signature ?? '')
      uploadDataConsent(data)
    },
    onSuccess: () => {
      showSuccessToast("Data consent form uploaded successfully!");
      goNext?.();
    },
    onError: (error: any) => {
      showErrorToast(formatErrorMessage(error));
    }
  })

  const onSubmit = () => {
    mutation.mutate(new FormData())
  }

  return (
    <>
      <PageTitle title='Employee Data Consent Form' subText="Information will remain confidential and used for administrative purposes." fontWeight='medium' />
      <Divider />
      <DataConsentDisclosure />
      <form onSubmit={handleSubmit(onSubmit)}>
        <Divider />
        <HStack justify='space-between'>
          <Text className="font-medium text-sm">Signature</Text>
          <FileUploadInput onFileChange={setSignature} w='500px' />
        </HStack>
        <EmployeeDataItem label='Date' value='' isDateInput />
        <Divider />
        <Flex justify='end' gap={3}>
          <Button variant='outline' children='Back' onClick={goBack} />
          <Button children='Next' type='submit' disabled={!signature || mutation.isPending} loading={mutation.isPending} />
        </Flex>
      </form>
    </>
  )
}