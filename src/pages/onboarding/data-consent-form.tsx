import { DataConsentDisclosure } from "@/components/collection/disclosures"
import { EmployeeDataItem } from "@/components/collection/employee-data-item"
import { PageTitle } from "@/components/common/page-title"
import { Button } from "@/components/ui/button"
import { Divider } from "@/components/ui/divider"
import { FileUploadInput } from "@/components/ui/file-upload"
import { StepProps } from "@/utils/model"
import { Flex } from "@chakra-ui/react"

export const DataConsentForm = ({ goBack, goNext }: StepProps) => {
  return (
    <>
      <PageTitle title='Employee Data Consent Form' subText="Information will remain confidential and used for administrative purposes." fontWeight='medium' />
      <Divider />
      <DataConsentDisclosure />
      <form>
        <Divider />
        <FileUploadInput label='Signature' w='500px' />
        <EmployeeDataItem label='Date' value='' isDateInput />
        <Divider />
        <Flex justify='end' gap={3}>
          <Button variant='outline' children='Back' onClick={goBack} />
          <Button children='Next' onClick={goNext} />
        </Flex>
      </form>
    </>
  )
}