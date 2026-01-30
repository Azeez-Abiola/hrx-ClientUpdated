import { Resolver, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { PageTitle } from "@/components/ui/page-title"
import { Button } from "@/components/ui/button"
import { Divider } from "@/components/ui/divider"
import { RHFInput, RHFRadio, RHFTextarea } from "@/components/ui/rhf-fields/rhf-fields"
import { Flex, HStack, Stack, Text } from "@chakra-ui/react"
import { FileUploadInput } from "@/components/ui/file-upload"
import { StepProps } from "@/utils/model"
import useOnboardingStore from "@/store/onboarding"
import { EmergencyContactFormData, EmergencyContactSchema } from "@/schemas/onboarding"
import { useMutation } from "@tanstack/react-query"
import { uploadEmergencyContactData } from "@/services/onboarding"
import { showSuccessToast, showErrorToast } from "@/components/ui/toast"
import { formatErrorMessage } from "@/utils/lib"

export const EmergencyContactForm = ({ goBack, goNext }: StepProps) => {
  const { onboardingData } = useOnboardingStore();

  const { control, handleSubmit } = useForm<EmergencyContactFormData>({
    resolver: zodResolver(EmergencyContactSchema) as Resolver<EmergencyContactFormData>,
    defaultValues: {
      name: onboardingData.emergencyContact?.name || "",
      relationship: onboardingData.emergencyContact?.relationship || "",
      primaryPhoneNumber: onboardingData.emergencyContact?.primaryPhoneNumber || "",
      secondaryPhoneNumber: onboardingData.emergencyContact?.secondaryPhoneNumber || "",
      email: onboardingData.emergencyContact?.email || "",
      bloodGroup: onboardingData.emergencyContact?.bloodGroup || "",
      allergies: onboardingData.emergencyContact?.allergies || "",
      hasDisabilityRequiringAccommodation: onboardingData.emergencyContact?.hasDisabilityRequiringAccommodation || "",
      disabilityDetails: onboardingData.emergencyContact?.disabilityDetails || "",
      hasSpecialNeedsConsiderations: onboardingData.emergencyContact?.hasSpecialNeedsConsiderations || "",
      specialNeedsConsiderationDetails: onboardingData.emergencyContact?.specialNeedsConsiderationDetails || "",
    },
  });

  const mutation = useMutation({
    mutationFn: uploadEmergencyContactData,
    onSuccess: () => {
      showSuccessToast("Life insurance data uploaded successfully!");
      goNext?.();
    },
    onError: (error: any) => {
      showErrorToast(formatErrorMessage(error));
    }
  });

  const onSubmit = (data: EmergencyContactFormData) => {
    mutation.mutate(data);
  };

  return (
    <>
      <PageTitle title='Emergency Contact Information' subText='Provide details of who to contact in case of an emergency.' fontWeight='medium' />
      <Divider />
      <form onSubmit={handleSubmit(onSubmit)}>
        <HStack justify='space-between'>
          <Text className='text-dark font-medium text-sm'>Contact Information</Text>
          <Stack gap={2}>
            <RHFInput name='name' width='500px' label='Full Name' orientation="vertical" control={control} />
            <RHFInput name='relationship' width='500px' label='Relationship to Employee' orientation="vertical" control={control} />
            <RHFInput name='primaryPhoneNumber' width='500px' label='Primary Contact Phone' orientation="vertical" control={control} />
            <RHFInput name='secondaryPhoneNumber' width='500px' label='Secondary Contact Phone' orientation="vertical" control={control} />
            <RHFInput name='email' width='500px' label='Emergency Contact Email' orientation="vertical" control={control} />
          </Stack>
        </HStack>
        <Divider />

        <HStack justify='space-between'>
          <Text className='text-dark font-medium text-sm'>Medical Information (if applicable)</Text>
          <Stack gap={2}>
            <RHFInput name='bloodGroup' width='500px' label='Blood Group' orientation="vertical" control={control} />
            <RHFInput name='allergies' width='500px' label='Allergies' orientation="vertical" control={control} />
          </Stack>
        </HStack>

        <Divider />
        <HStack justify='space-between'>
          <Text className='text-dark font-medium text-sm'>
            Additional Information
          </Text>

          <Stack gap={3} w='500px'>
            <Text className='text-dark font-medium text-sm'>
              Do you have any specific medical conditions or disabilities that may require accommodation during an emergency?
            </Text>
            <RHFRadio
              control={control}
              name='hasDisabilityRequiringAccommodation'
              options={[
                { label: 'Yes', value: 'yes' },
                { label: 'No', value: 'no' },
              ]} />
            <RHFTextarea
              label="If yes, please provide details"
              name='disabilityDetails'
              control={control}
              orientation="vertical"
            />

            <Text className='text-dark font-medium text-sm mt-2'>
              Do you have any special needs or considerations during an emergency evacuation?
            </Text>
            <RHFRadio
              control={control}
              name='hasSpecialNeedsConsiderations'
              options={[
                { label: 'Yes', value: 'yes' },
                { label: 'No', value: 'no' },
              ]} />
            <RHFTextarea
              label="If yes, please provide details"
              name='specialNeedsConsiderationDetails'
              control={control}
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
          <Button
            children='Next'
            type="submit"
            disabled={mutation.isPending}
            loading={mutation.isPending}
          />
        </Flex>
      </form>
    </>
  )
}