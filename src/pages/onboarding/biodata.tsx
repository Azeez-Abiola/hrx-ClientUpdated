import { Box, createListCollection, Flex, HStack, Stack, Text } from "@chakra-ui/react"
import { PageTitle } from "@/components/common/page-title"
import { Button } from "@/components/ui/button";
import { Divider } from "@/components/ui/divider"
import { SectionBox } from "@/components/ui/section-box"
import { AccordionItem, AccordionItemContent, AccordionItemTrigger, AccordionRoot, } from "@/components/ui/accordion"
import { FileUploadInput } from "@/components/ui/file-upload";
import { EmployeeDataItem } from "@/components/collection/employee-data-item";
import { RHFInput, RHFSelect, RHFTextarea } from "@/components/ui/rhf-fields";
import { FormProvider, useForm } from "react-hook-form";
import { ConflictOfInterestDisclosure } from "@/components/collection/disclosures";

type FormValues = {
  maritalStatus: string;
  spouseName?: string;
  spousePhone?: string;
  marriageDate?: string;
  childrenNames?: string;
  nextOfKinName?: string;
  nextOfKinRelationship?: string;
  nextOfKinDOB?: string;
  nextOfKinAddress?: string;
  nextOfKinContact?: string;
  conflictOfInterestDetails?: string;
  conflictOfInterestRelationship?: string;
  name?: string;
  convictionDetails?: string;
  referee1Name?: string;
  referee1Address?: string;
  referee1Contact?: string;
  referee1Email?: string;
  referee2Name?: string;
  referee2Address?: string;
  referee2Contact?: string;
  referee2Email?: string;
};

export const BioData = () => {
  const methods = useForm<FormValues>({
    defaultValues: {
      maritalStatus: "",
    },
  });
  const { control, watch, getValues } = methods;

  const maritalStatus = watch("maritalStatus");

  return (
    <Box>
      <HStack justify='space-between'>
        <PageTitle title='Bio Data Form' subText='Carefully fill this form with accurate information.' />
        <HStack>
          <Button variant='outline' children='Back' />
          <Button children='Next' />
        </HStack>
      </HStack>
      <Divider />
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
                    <FileUploadInput w='512px' />
                  </Flex>
                  <Divider />
                  <EmployeeDataItem label='Surname' value='surname' topDivider={false} />
                  <EmployeeDataItem label='Other names' value='other names' />
                  <EmployeeDataItem label='Home address' value='home address' textarea />
                  <EmployeeDataItem label='Telephone' value='telephone' />
                  <EmployeeDataItem label='Email' value='email' />
                  <EmployeeDataItem label='Sex' value='sex' select collection={sexCollection} />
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
                        control={control!}
                        width='500px'
                        collection={maritalStatusCollection}
                        arrayValue={false}
                      />
                      {maritalStatus === 'married' && (
                        <>
                          <RHFInput
                            label="Marriage Date"
                            orientation="vertical"
                            name='marriageDate'
                            control={control!}
                            type="date"
                          />
                          <RHFInput
                            label="Name of Spouse"
                            orientation="vertical"
                            name='spouseName'
                            control={control!}
                          />
                          <RHFInput
                            label="Name of Children (if any)"
                            orientation="vertical"
                            name='childrenNames'
                            control={control!}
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
                        name='nextOfKinName'
                        control={control!}
                      />
                      <RHFInput
                        label="Relationship"
                        orientation="vertical"
                        name='nextOfKinRelationship'
                        control={control!}
                      />
                      <RHFInput
                        label="Date of Birth"
                        orientation="vertical"
                        name='nextOfKinDOB'
                        control={control!}
                        type="date"
                      />
                      <RHFInput
                        label="Contact"
                        orientation="vertical"
                        name='nextOfKinContact'
                        control={control!}
                        type="number"
                        placeholder="+234 800 000 0000"
                      />
                      <RHFTextarea
                        label="Address"
                        name='nextOfKinAddress'
                        orientation="vertical"
                        control={control!}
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
                  control={control!}
                  width='500px'
                />
                <EmployeeDataItem label='Relationship with the concerned party/entity' value='' />
                <Divider />
                <Text className='text-dark font-medium text-sm'>I confirm that I am not conflicted in any of the above situations</Text>
                <Stack gap={3} mt={2}>
                  <RHFInput label="Name" orientation="vertical" name='name' control={control!} width='500px' />
                  <FileUploadInput label='Signature Upload' orientation="vertical" w='500px' />
                </Stack>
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
                  control={control!}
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
                      name='referee1Name'
                      control={control!}
                      width='500px'
                    />
                    <RHFTextarea
                      label="Address"
                      orientation="vertical"
                      name='referee1Address'
                      control={control!}
                      width='500px'
                    />
                    <RHFInput
                      label="Phone Contact"
                      orientation="vertical"
                      name='referee1Contact'
                      control={control!}
                      type="number"
                      placeholder="+234 800 000 0000"
                    />
                    <RHFInput
                      label="Email Address"
                      orientation="vertical"
                      name='referee1Email'
                      control={control!}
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
                      name='referee2Name'
                      control={control!}
                      width='500px'
                    />
                    <RHFTextarea
                      label="Address"
                      orientation="vertical"
                      name='referee2Address'
                      control={control!}
                      width='500px'
                    />
                    <RHFInput
                      label="Phone Contact"
                      orientation="vertical"
                      name='referee2Contact'
                      control={control!}
                      type="number"
                      placeholder="+234 800 000 0000"
                    />
                    <RHFInput
                      label="Email Address"
                      orientation="vertical"
                      name='referee2Email'
                      control={control!}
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
        <Button children='Next' />
      </Flex>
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