import { useFieldArray, useForm } from "react-hook-form";
import { PageTitle } from "@/components/ui/page-title"
import { Divider } from "@/components/ui/divider"
import { RHFInput } from "@/components/ui/rhf-fields";
import { Flex, HStack, IconButton, Stack, Text } from "@chakra-ui/react";
import { Button } from "@/components/ui/button";
import { FileUploadInput } from "@/components/ui/file-upload";
import { StepProps } from "@/utils/model";
import { FiPlus, FiTrash2 } from "react-icons/fi";

import { useMutation } from "@tanstack/react-query";
import { uploadInsuranceData } from "@/services/onboarding";
import { showErrorToast, showSuccessToast } from "@/components/ui/toast";
import { formatErrorMessage } from "@/utils/lib";

type Nominee = {
  fullName: string;
  relationship: string;
  percentage: number;
};

type LifeInsuranceFormValues = {
  nominees: Nominee[];
};

type NomineeSectionProps = {
  index: number;
  control: any;
  onRemove?: () => void;
};

const NomineeSection: React.FC<NomineeSectionProps> = ({ index, control, onRemove }) => {
  const label = `Nominee ${index + 1}`;
  const baseName = `nominees.${index}`;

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
          />
        </Stack>
      </HStack>
      <Divider />
    </>
  );
};

export const LifeInsurance = ({ goBack, goNext }: StepProps) => {
  const { control, handleSubmit } = useForm<LifeInsuranceFormValues>({
    defaultValues: {
      nominees: [
        {
          fullName: "",
          relationship: "",
          percentage: 0,
        },
      ],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "nominees",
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

  const onSubmit = (data: LifeInsuranceFormValues) => {
    mutation.mutate(data);
  };

  return (
    <>
      <PageTitle title='Life Insurance Nomination Form' subText='Carefully read and fill in the correct details.' fontWeight='medium' />
      <Divider />
      <Text className="text-dark py-2">
        I hereby request the Trustee of the scheme to pay any benefits in the name which shall become
        due under the Rules of the Scheme to:
      </Text>
      <Divider />

      <form onSubmit={handleSubmit(onSubmit)}>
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
            className="w-fit"
            icon={<FiPlus />}
            onClick={() => append({ fullName: "", relationship: "", percentage: 0 })}
          >
            Add Nominee
          </Button>
        </Stack>
      </form>
      <Text className="text-dark py-4">
        In the proportion(s) indicated against the name of each nominee if more than ONE person is named
        and I request the Trustee to record this nomination as my wish.
      </Text>
      <HStack justify='space-between'>
        <Text className='text-dark font-medium text-sm'>Attach your signature for consent and authorization</Text>
        <FileUploadInput orientation="vertical" w='500px' />
      </HStack>
      <Divider />
      <Flex justify='flex-end' gap={3} mt={4}>
        <Button variant='outline' children='Back' onClick={goBack} />
        <Button
          children='Next'
          type="submit"
          onClick={handleSubmit(onSubmit)}
          disabled={mutation.isPending}
          loading={mutation.isPending}
        />
      </Flex>
    </>
  )
}