import { useForm } from "react-hook-form"
import { PageTitle } from "@/components/common/page-title"
import { Button } from "@/components/ui/button"
import { Divider } from "@/components/ui/divider"
import { RHFInput, RHFTextarea } from "@/components/ui/rhf-fields"
import { Flex, HStack, Stack, Text } from "@chakra-ui/react"
import { FileUploadInput } from "@/components/ui/file-upload"
import { StepProps } from "@/utils/model"

export const EmergencyContactForm = ({ goBack, goNext }: StepProps) => {
  const { control } = useForm();
  return (
    <>
      <PageTitle title='Emergency Contact Information' subText='Provide details of who to contact in case of an emergency.' fontWeight='medium' />
      <Divider />
      <form>
        <HStack justify='space-between'>
          <Text className='text-dark font-medium text-sm'>Contact Information</Text>
          <Stack gap={2}>
            <RHFInput name='emergencyContactName' width='500px' label='Full Name' orientation="vertical" control={control!} />
            <RHFInput name='emergencyContactRelationship' width='500px' label='Relationship to Employee' orientation="vertical" control={control!} />
            <RHFInput name='emergencyContactPhone1' width='500px' label='Primary Contact Phone' orientation="vertical" control={control!} />
            <RHFInput name='emergencyContactPhone2' width='500px' label='Secondary Contact Phone' orientation="vertical" control={control!} />
            <RHFInput name='emergencyContactEmail' width='500px' label='Emergency Contact Email' orientation="vertical" control={control!} />
          </Stack>
        </HStack>
        <Divider />
        <HStack justify='space-between'>
          <Text className='text-dark font-medium text-sm'>Medical Information (if applicable)</Text>
          <Stack gap={2}>
            <RHFInput name='bloodGroup' width='500px' label='Blood Group' orientation="vertical" control={control!} />
            <RHFInput name='allergies' width='500px' label='Allergies' orientation="vertical" control={control!} />
          </Stack>
        </HStack>
        <Divider />
        <HStack justify='space-between'>
          <Text className='text-dark font-medium text-sm'>Additional Information</Text>
          <Stack gap={2} w='500px'>
            <Text className='text-dark font-medium text-sm'>
              Do you have any specific medical conditions or disabilities that may require accommodation during an emergency?
            </Text>
            <HStack>
              <label>
                <input type='radio' />
                Yes
              </label>
              <label>
                <input type='radio' />
                No
              </label>
            </HStack>
            <RHFTextarea
              label="If yes, please provide details"
              name='details'
              control={control!}
              orientation="vertical"
            />
            <Text className='text-dark font-medium text-sm mt-2'>
              Do you have any special needs or considerations during an emergency evacuation?
            </Text>
            <HStack>
              <label>
                <input type='radio' />
                Yes
              </label>
              <label>
                <input type='radio' />
                No
              </label>
            </HStack>
            <RHFTextarea
              label="If yes, please provide details"
              name='specialNeeds'
              control={control!}
              orientation="vertical"
            />
          </Stack>
        </HStack>
        <Divider />
        <HStack justify='space-between'>
          <Text className='text-dark font-medium text-sm'>I authorize the company to use the above emergency contact information in case of an emergency or when necessary for my well-being. I understand that this information will be kept confidential and used solely for emergency purposes.</Text>
          <FileUploadInput label="Attach your signature for consent and authorization" orientation="vertical" w='500px' />
        </HStack>
        <Divider />
        <Flex justify='end' gap={3}>
          <Button variant='outline' children='Back' onClick={goBack} />
          <Button children='Next' onClick={goNext} />
        </Flex>
      </form>
    </>
  )
}