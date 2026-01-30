import { Box, createListCollection, Flex, HStack, Image, Input, Stack, Text } from "@chakra-ui/react";
import { PageTitle } from "@/components/ui/page-title";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Divider } from "@/components/ui/divider";
import { PageBreadcrumb } from "@/components/ui/page-breadcrumb";
import { SectionBox } from "@/components/ui/section-box";
import { RHFInput, RHFSelect, RHFTextarea } from "@/components/ui/rhf-fields/rhf-fields";
import { InputGroup } from "@/components/ui/input-group";
import { FileUploadInput } from "@/components/ui/file-upload";
import pdfIcon from '/icons/pdf.png'
import purpleCheck from '/icons/purple-check.svg'
import { AddKeyResult } from "./add-key-result";
import { Modal } from "@/components/ui/modal";
import { Badge } from "@/components/ui/badge";
import { DataTable } from "@/components/ui/data-table";
import { KeyResultsList } from "@/utils/data";
import { useColumns } from "./columns";

const CreateOkr = () => {
  const { control } = useForm();
  const columns = useColumns()
  return (
    <>
      <PageBreadcrumb my={4} items={[
        { label: 'Performance', to: '/user/performance' },
        { label: 'Add Objective', isCurrent: true }]}
      />
      <Flex justify='space-between' py={4}>
        <PageTitle title="Add Objective" subText="Add new Objectives and Key Results." />
        <HStack>
          <Button variant='purplePlain' children='Save Draft' />
          <Button variant='outline' children='Cancel' />
          <Button variant='primary' children='Save OKR' />
        </HStack>
      </Flex>
      <Divider />

      <SectionBox p={0}>
        <Box bg='#FAFBFD' p={4} roundedTop='12px'>
          <PageTitle title='Objective' fontSize='20px' />
        </Box>
        <Divider my={0} />
        <form className="p-4">
          <Stack gap={4}>
            <RHFInput
              label="Objective"
              control={control}
              name='objective'
              orientation="vertical"
              placeholder="Dulux E-commerce Solution"
            />
            <RHFTextarea
              label="Description"
              control={control}
              name='description'
              orientation="vertical"
              placeholder="The Dulux E-commerce Solution project aims to design and develop a seamless online shopping platform for Dulux paints and related products."
            />

            <HStack align='end'>
              <Stack>
                <Text className="text-dark text-sm font-medium">Total weight</Text>
                <InputGroup
                  className='bg-white border border-[#D0D5DD] h-[3rem] rounded-[8px] pl-3'
                >
                  <>
                    <Input name='weight' readOnly placeholder='30' w='200px' focusRing='none' />
                    <RHFSelect bg='#F9FAFB' control={control} name="weight" collection={weightTypes} placeholder="%Percentage" width='200px' />

                  </>
                </InputGroup>
              </Stack>
              <RHFInput
                label="Start Date"
                control={control}
                name='start'
                orientation="vertical"
                type="date"
                width='400px'
              />
              <RHFInput
                label="End Date"
                control={control}
                name='end'
                orientation="vertical"
                type="date"
                width='400px'
              />
            </HStack>
            <span className="text-[#475467] text-sm">Note: This Objective is would be reviewed by the line manager</span>
          </Stack>
        </form>
      </SectionBox>

      <SectionBox p={0} mt={5}>
        <Box bg='#FAFBFD' p={4} roundedTop='12px' className="flex items-center justify-between">
          <HStack>
            <PageTitle title='Key Results' fontSize='20px' />
            <Badge>6</Badge>
          </HStack>
          <Modal
            triggerContent="Add Key Result"
            triggerVariant="outline"
            modalContent={<AddKeyResult />}
          />
        </Box>
        <Divider my={0} />
        <SectionBox className="border border-red-700" m={0}>
          <DataTable my={'0px'} columns={columns} data={KeyResultsList} />
        </SectionBox>
      </SectionBox>

      <SectionBox p={0} mt={5}>
        <Box bg='#FAFBFD' p={4} roundedTop='12px'>
          <PageTitle title='Documents' fontSize='20px' />
        </Box>
        <Divider my={0} />
        <Stack m={4} gap={3}>
          <SectionBox className="flex items-center justify-between">
            <HStack>
              <Image src={pdfIcon} />
              <Stack gap={0}>
                <Text className="text-[#344054] font-medium font-sm">Tech design requirements.pdf</Text>
                <Text className="text-[#475467] font-sm">200 KB – 100% uploaded</Text>
              </Stack>
            </HStack>
            <Image src={purpleCheck} alt='check' />
          </SectionBox>
          <SectionBox className="flex items-center justify-between">
            <HStack>
              <Image src={pdfIcon} />
              <Stack gap={0}>
                <Text className="text-[#344054] font-medium font-sm">Tech design requirements.pdf</Text>
                <Text className="text-[#475467] font-sm">200 KB – 100% uploaded</Text>
              </Stack>
            </HStack>
            <Image src={purpleCheck} alt='check' />
          </SectionBox>
          <FileUploadInput />
        </Stack>
      </SectionBox>

      <Flex justify='end' mt={5} gap={4}>
        <Button variant="purplePlain" children="Save Draft" />
        <Button variant="outline" children="Cancel" />
        <Button variant="primary" children="Save OKR" />
      </Flex>
    </>
  )
};

const weightTypes = createListCollection({
  items: [
    { label: '% Percentage', value: 'percentage' },
    { label: '# Number', value: 'points' },
    { label: 'Rating Scale', value: 'rating-scale' },
    { label: 'Yes/No', value: 'yes/no' },
  ]
})

export default CreateOkr;