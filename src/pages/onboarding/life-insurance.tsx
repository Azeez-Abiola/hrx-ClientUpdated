import { Controller, useFieldArray, useForm, Resolver } from "react-hook-form";
import { PageTitle } from "@/components/ui/page-title"
import { Divider } from "@/components/ui/divider"
import { RHFInput } from "@/components/ui/rhf-fields/rhf-fields";
import { Box, Flex, HStack, IconButton, Stack, Text } from "@chakra-ui/react";
import { Button } from "@/components/ui/button";
import { FileUploadInput } from "@/components/ui/file-upload";
import { StepProps } from "@/utils/model";
import { FiPlus, FiTrash2 } from "react-icons/fi";

import { useMutation } from "@tanstack/react-query";
import { uploadInsuranceData } from "@/services/onboarding";
import { showErrorToast, showSuccessToast } from "@/components/ui/toast";
import { formatErrorMessage } from "@/utils/lib";
import { zodResolver } from "@hookform/resolvers/zod";
import { LifeInsuranceSchema, LifeInsuranceFormData } from "@/schemas/onboarding";
import useOnboardingStore from "@/store/onboarding";

type NomineeSectionProps = {
  index: number;
  control: any;
  onRemove?: () => void;
};

const NomineeSection: React.FC<NomineeSectionProps> = ({ index, control, onRemove }) => {
  const label = `Nominee ${index + 1}`;
  const baseName = `insuranceNominees.${index}`;

  return (
    <>
      <HStack justify="space-between" align="start">
        <HStack gap={4}>
          <Text className="text-dark font-medium text-sm">
            {label}
          </Text>
          {onRemove && (
            <IconButton
              variant="plain"
              size="xs"
              onClick={onRemove}
              className="p-1 min-w-0 h-auto text-red-500 hover:text-red-700"
            >
              <FiTrash2 />
            </IconButton>
          )}
        </HStack>
        <Stack gap={3}>
          <RHFInput
            label="Full Name"
            orientation="vertical"
            name={`${baseName}.fullName`}
            control={control}
            width="500px"
          />
          <RHFInput
            label="Relationship"
            orientation="vertical"
            name={`${baseName}.relationship`}
            control={control}
            width="500px"
          />
          <RHFInput
            label="Percentage of Benefit"
            orientation="vertical"
            name={`${baseName}.percentage`}
            control={control}
            type="number"
            placeholder="0"
            endElement={"%"}
          />
        </Stack>
      </HStack>
      <Divider />
    </>
  );
};

export const LifeInsurance = ({ goBack, goNext }: StepProps) => {
  const { onboardingData } = useOnboardingStore();

  const { control, handleSubmit } = useForm<LifeInsuranceFormData>({
    resolver: zodResolver(LifeInsuranceSchema) as Resolver<LifeInsuranceFormData>,
    defaultValues: {
      insuranceNominees: onboardingData.lifeInsurance?.insuranceNominees?.length
        ? onboardingData.lifeInsurance.insuranceNominees
        : [{ fullName: "", relationship: "", percentage: 0 }],
      signature: onboardingData.lifeInsurance?.signature || null,
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "insuranceNominees",
  });

  const mutation = useMutation({
    mutationFn: uploadInsuranceData,
    onSuccess: () => {
      showSuccessToast("Life insurance data uploaded successfully!");
      goNext?.();
    },
    onError: (error: any) => {
      showErrorToast(formatErrorMessage(error));
    }
  });

  const onSubmit = (data: LifeInsuranceFormData) => {
    mutation.mutate(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <PageTitle title='Life Insurance Nomination Form' subText='Carefully read and fill in the correct details.' fontWeight='medium' />
      <Divider />
      <Text className="text-dark py-2">
        I hereby request the Trustee of the scheme to pay any benefits in the name which shall become
        due under the Rules of the Scheme to:
      </Text>
      <Divider />

      <Stack gap={2}>
        {fields.map((field, index) => (
          <NomineeSection
            key={field.id}
            index={index}
            control={control}
            onRemove={fields.length > 1 ? () => remove(index) : undefined}
          />
        ))}
        <Button
          type="button"
          variant="ghost"
          className="w-fit"
          icon={<FiPlus />}
          onClick={() => append({ fullName: "", relationship: "", percentage: 0 })}
        >
          Add Nominee
        </Button>
      </Stack>

      <Text className="text-dark py-4">
        In the proportion(s) indicated against the name of each nominee if more than ONE person is named
        and I request the Trustee to record this nomination as my wish.
      </Text>
      <HStack justify='space-between'>
        <Text className='text-dark font-medium text-sm'>Attach your signature for consent and authorization</Text>
        <Controller
          name="signature"
          control={control}
          render={({ field }) => (
            <Box w="500px">
              <FileUploadInput
                orientation="vertical"
                w='full'
                onFileChange={field.onChange}
              />
            </Box>
          )}
        />
      </HStack>
      <Divider />
      <Flex justify='flex-end' gap={3} mt={4}>
        <Button variant='outline' onClick={goBack} children='Back' />
        <Button
          children='Next'
          type="submit"
          disabled={mutation.isPending}
          loading={mutation.isPending}
        />
      </Flex>
    </form>
  );
};