import { DataConsentDisclosure } from "@/components/collection/disclosures"
import { EmployeeDataItem } from "@/components/collection/employee-data-item"
import { PageTitle } from "@/components/common/page-title"
import { Button } from "@/components/ui/button"
import { Divider } from "@/components/ui/divider"
import { FileUploadInput } from "@/components/ui/file-upload"
import { Flex } from "@chakra-ui/react"

export const DataConsentForm = () => {
  return (
    <>
      <PageTitle title='Employee Data Consent Form' subText="Information will remain confidential and used for administrative purposes." />
      <Divider />
      <DataConsentDisclosure />
      <form>
        <EmployeeDataItem label=' Full Name' value='' />
        <Divider />
        <FileUploadInput label='Signature' w='500px' />
        <EmployeeDataItem label='Email Address' value='' />
        <EmployeeDataItem label='Phone Number' value='' />
        <EmployeeDataItem label='Date' value='' isDateInput />
        <Divider />
        <Flex justify='end'>
          <Button children='Save' />
        </Flex>
      </form>
    </>
  )
}