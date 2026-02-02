import { Box, createListCollection, Flex, HStack, Stack, Text } from "@chakra-ui/react"
import { PageTitle } from "@/components/ui/page-title"
import { Button } from "@/components/ui/button";
import { Divider } from "@/components/ui/divider"
import { SectionBox } from "@/components/ui/section-box"
import { AccordionItem, AccordionItemContent, AccordionItemTrigger, AccordionRoot, } from "@/components/ui/accordion"
import { FileUploadInput } from "@/components/ui/file-upload";
import { EmployeeDataItem } from "@/components/collection/employee-data-item";
import { RHFInput, RHFSelect, RHFTextarea } from "@/components/ui/rhf-fields";
import { FormProvider, useForm } from "react-hook-form";
import { ConflictOfInterestDisclosure } from "@/components/collection/disclosures";
import { StepProps } from "@/utils/model";
import { BioDataFormData } from "@/schemas/onboarding";
import { useMutation } from "@tanstack/react-query";
import { BiodataPayload, uploadBiodata } from "@/services/onboarding";
import { showErrorToast, showSuccessToast } from "@/components/ui/toast";
import { formatErrorMessage } from "@/utils/lib";
import useAuthStore from "@/store/auth";
import { useEffect, useState } from "react";


export const BioData = ({ goNext }: StepProps) => {
  const methods = useForm<BioDataFormData>({
    defaultValues: {
      maritalStatus: "",
    },
  });
  const { control, watch, handleSubmit, getValues } = methods;
  const { user } = useAuthStore.getState()

  const maritalStatus = watch("maritalStatus");

  const [files, setFiles] = useState<File | null>(null);
  const uploadedPassport = files;

  useEffect(() => {
    console.log(uploadedPassport)
  }, []);

  const mutation = useMutation({
    mutationFn: (data: BiodataPayload) => uploadBiodata(data),
    onSuccess: () => {
      showSuccessToast
        ("Bio data uploaded successfully!");
      goNext?.();
    },
    onError: (error: any) => {
      showErrorToast(formatErrorMessage(error));
    }
  })

  const onSubmit = (data: BioDataFormData) => {
    const payload: BiodataPayload = {
      profilePicture: uploadedPassport!,
      otherNames: user?.firstName ?? "First Name",
      surname: user?.lastName ?? "Last Name",
      homeAddress: user?.homeAddress ?? "",
      phoneNumber: user?.phone ?? "",
      sex: user?.sex ?? "",
      email: user?.email ?? "",
      dateOfBirth: user?.dateOfBirth ?? "",
      nationality: user?.nationality ?? "",
      stateOfOrigin: user?.stateOfOrigin ?? "",
      maritalStatus: data.maritalStatus,
      dateOfMarriage: data.dateOfMarriage ?? "",
      spouseName: data.spouseName ?? "",
      numberOfChildren: data.numberofChildren ?? "",
      nextOfKin: [
        {
          name: data.nextOfKin?.name,
          relationship: data.nextOfKin?.relationship,
          dob: data.nextOfKin?.dateOfBirth,
          contact: data.nextOfKin?.contact,
          address: data.nextOfKin?.address,
        },
      ],

      disability: data.disability ?? "",
      heightInMetres: user?.height ?? 0,
      weightInKilograms: user?.weight ?? 0,
      isConflicted: data.conflictDetails ? true : false,
      conflictDetails: data.conflictOfInterestDetails ?? "",
      relationshipWithConflictedEntity:
        data.conflictOfInterestRelationship ?? "",
      convictionDetails: data.convictionDetails ?? "",
      referees: [
        data.referee1,
        data.referee2,
      ].filter(Boolean),
    }

    mutation.mutate(payload)
  }

  return (
    <Box>
      <PageTitle title='Bio Data Form' subText='Carefully fill this form with accurate information.' fontWeight='medium' />
      <Divider />
      <form onSubmit={handleSubmit((data) => onSubmit(data))}>
        <AccordionRoot collapsible defaultValue={['personal-info']}>
          <AccordionItem value='personal-info' mb={4}>
            <SectionBox bg='#F9FAFB'>
              <AccordionItemTrigger>
                Section A: Personal Particulars
              </AccordionItemTrigger>
              <AccordionItemContent>
                <FormProvider {...methods}>
                  <Box className="bg-white p-3 mt-2 rounded-md w-full">
                    <Flex justify='space-between'>
                      <PageTitle title='Passport Photo' subText='This will be displayed as the main header' fontSize='14' spacing={0} />
                      <FileUploadInput w='512px' onFileChange={setFiles} />
                    </Flex>
                    <Divider />
                    <EmployeeDataItem label='Surname' value={user?.lastName} topDivider={false} />
                    <EmployeeDataItem label='Other names' value={user?.firstName} />
                    <EmployeeDataItem label='Home address' value='homeAddress' textarea />
                    <EmployeeDataItem label='Telephone' value='telephone' />
                    <EmployeeDataItem label='Email' value={user?.email} />
                    <EmployeeDataItem label='Sex' value='male' select collection={sexCollection} />
                    <EmployeeDataItem label='Age' value='45' />
                    <EmployeeDataItem label='Date of Birth' value='01/01/1999' isDateInput />
                    <EmployeeDataItem label='Nationality' value='Nigerian' select collection={sexCollection} />
                    <EmployeeDataItem label='State of Origin' value='Lagos' select collection={sexCollection} />
                    <Divider />
                    <HStack justify='space-between'>
                      <Text className='text-dark font-medium text-sm'>Marital Status</Text>
                      <Stack gap={3}>
                        <RHFSelect
                          label='Status'
                          orientation="vertical"
                          value={getValues("maritalStatus")}
                          name="maritalStatus"
                          control={control}
                          width='500px'
                          collection={maritalStatusCollection}
                          arrayValue={false}
                        />
                        {maritalStatus === 'married' && (
                          <>
                            <RHFInput
                              label="Marriage Date"
                              orientation="vertical"
                              name='dateOfMarriage'
                              control={control}
                              type="date"
                            />
                            <RHFInput
                              label="Name of Spouse"
                              orientation="vertical"
                              name='spouseName'
                              control={control}
                            />
                            <RHFInput
                              label="Name of Children (if any)"
                              orientation="vertical"
                              name='numberofChildren'
                              control={control}
                            />
                          </>
                        )}
                      </Stack>
                    </HStack>
                    <Divider />
                    <HStack justify='space-between'>
                      <Text className='text-dark font-medium text-sm'>Next of Kin</Text>
                      <Stack gap={3}>
                        <RHFInput
                          label="Full Name"
                          orientation="vertical"
                          name='nextOfKin.name'
                          control={control}
                        />
                        <RHFInput
                          label="Relationship"
                          orientation="vertical"
                          name='nextOfKin.relationship'
                          control={control}
                        />
                        <RHFInput
                          label="Date of Birth"
                          orientation="vertical"
                          name='nextOfKin.dateOfBirth'
                          control={control}
                          type="date"
                        />
                        <RHFInput
                          label="Contact"
                          orientation="vertical"
                          name='nextOfKin.contact'
                          control={control}
                          type="number"
                          placeholder="+234 800 000 0000"
                        />
                        <RHFTextarea
                          label="Address"
                          name='nextOfKin.address'
                          orientation="vertical"
                          control={control}
                          width='500px'
                        />
                      </Stack>
                    </HStack>
                  </Box>
                </FormProvider>
              </AccordionItemContent>
            </SectionBox>
          </AccordionItem>

          <AccordionItem value='health-info' mb={4}>
            <SectionBox bg='#F9FAFB'>
              <AccordionItemTrigger>
                Section B: Health
              </AccordionItemTrigger>
              <AccordionItemContent>
                <Box className="bg-white p-3 mt-2 rounded-md w-full">
                  <EmployeeDataItem label='Physical Disability (if any)' value='' topDivider={false} />
                  <EmployeeDataItem label='Height' value='' />
                  <EmployeeDataItem label='Weight' value='' />
                </Box>
              </AccordionItemContent>
            </SectionBox>
          </AccordionItem>

          <AccordionItem value='conflict-of-interest' mb={4}>
            <SectionBox bg='#F9FAFB'>
              <AccordionItemTrigger>
                Section C: Conflict of Interest Disclosure
              </AccordionItemTrigger>
              <AccordionItemContent>
                <Box className="bg-white p-3 mt-2 rounded-md w-full">
                  <ConflictOfInterestDisclosure />
                  <Divider />
                  <RHFTextarea
                    label="State any conflict of interest situation(s) you wish to report"
                    name='conflictOfInterestDetails'
                    control={control}
                    width='500px'
                  />
                  <EmployeeDataItem label='Relationship with the concerned party/entity' value='' />
                  <Divider />
                  <HStack justify={'space-between'}>
                    <Text>
                      I confirm that I am not conflicted in any of the above situations
                    </Text>
                    <FileUploadInput w='500px' />
                  </HStack>
                </Box>
              </AccordionItemContent>
            </SectionBox>
          </AccordionItem>

          <AccordionItem value='conviction' mb={4}>
            <SectionBox bg='#F9FAFB'>
              <AccordionItemTrigger>
                Section D: Conviction
              </AccordionItemTrigger>
              <AccordionItemContent>
                <Box className="bg-white p-3 mt-2 rounded-md w-full">
                  <RHFTextarea
                    label="Have you been ever convicted by any Court of Law? If yes, kindly give details"
                    name='convictionDetails'
                    control={control}
                    width='500px'
                  />
                </Box>
              </AccordionItemContent>
            </SectionBox>
          </AccordionItem>

          <AccordionItem value='referees' mb={4}>
            <SectionBox bg='#F9FAFB'>
              <AccordionItemTrigger>
                Section E: Referees
              </AccordionItemTrigger>
              <AccordionItemContent>
                <Box className="bg-white p-3 mt-2 rounded-md w-full">
                  <Text className='text-dark font-medium text-sm'>
                    Give names, addresses (contact and email) and phone numbers of 2 persons willing to supply references one of which must be a present employer/Head of Department.
                  </Text>
                  <Divider />
                  <HStack justify='space-between'>
                    <Text className='text-dark font-medium text-sm'>
                      Referee 1
                    </Text>
                    <Stack gap={3}>
                      <RHFInput
                        label="Full Name"
                        orientation="vertical"
                        name='referee1.name'
                        control={control}
                        width='500px'
                      />
                      <RHFTextarea
                        label="Address"
                        orientation="vertical"
                        name='referee1.address'
                        control={control}
                        width='500px'
                      />
                      <RHFInput
                        label="Phone Contact"
                        orientation="vertical"
                        name='referee1.contact'
                        control={control}
                        type="number"
                        placeholder="+234 800 000 0000"
                      />
                      <RHFInput
                        label="Email Address"
                        orientation="vertical"
                        name='referee1.email'
                        control={control}
                        width='500px'
                      />
                    </Stack>
                  </HStack>
                  <Divider />
                  <HStack justify='space-between'>
                    <Text className='text-dark font-medium text-sm'>
                      Referee 2
                    </Text>
                    <Stack gap={3}>
                      <RHFInput
                        label="Full Name"
                        orientation="vertical"
                        name='referee2.name'
                        control={control}
                        width='500px'
                      />
                      <RHFTextarea
                        label="Address"
                        orientation="vertical"
                        name='referee2.address'
                        control={control}
                        width='500px'
                      />
                      <RHFInput
                        label="Phone Contact"
                        orientation="vertical"
                        name='referee2.contact'
                        control={control}
                        type="number"
                        placeholder="+234 800 000 0000"
                      />
                      <RHFInput
                        label="Email Address"
                        orientation="vertical"
                        name='referee2.email'
                        control={control}
                        width='500px'
                      />
                    </Stack>
                  </HStack>
                </Box>
              </AccordionItemContent>
            </SectionBox>
          </AccordionItem>
        </AccordionRoot>

        <Flex justify='flex-end' gap={3} mt={4}>
          <Button
            children='Next'
            type="submit"
            disabled={mutation.isPending}
            loading={mutation.isPending} />
        </Flex>
      </form>
    </Box>
  )
};

const sexCollection = createListCollection({
  items: [
    { label: "Male", value: "male" },
    { label: "Female", value: "female" },
    { label: "Other", value: "other" },
  ],
});

const maritalStatusCollection = createListCollection({
  items: [
    { label: "Single", value: "single" },
    { label: "Married", value: "married" },
    { label: "Divorced", value: "divorced" },
    { label: "Widowed", value: "widowed" },
  ],
});