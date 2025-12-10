import { PageTitle } from "@/components/common/page-title"
import { Divider } from "@/components/ui/divider"
import { MedicalExamDisclosure } from "@/components/collection/disclosures"
import { Flex, HStack, Text } from "@chakra-ui/react"
import { Button } from "@/components/ui/button"
import { FileUploadInput } from "@/components/ui/file-upload"
import { StepProps } from "@/utils/model"

export const MedicalConsent = ({ goBack, goNext }: StepProps) => {
  return (
    <>
      <PageTitle title='Employee Consent For Medical Examination' subText='Carefully read this disclosure and upload your signature.' fontWeight='medium' />
      <Divider />
      <MedicalExamDisclosure />
      <Divider />
      <HStack justify='space-between'>
        <Text className='text-dark font-medium text-sm'>Attach your signature for consent and authorization</Text>
        <FileUploadInput orientation="vertical" w='500px' />
      </HStack>
      <Divider />
      <Flex justify='flex-end' gap={3} mt={4}>
        <Button variant='outline' children='Back' onClick={goBack} />
        <Button children='Next' onClick={goNext} />
      </Flex>
    </>
  )
}