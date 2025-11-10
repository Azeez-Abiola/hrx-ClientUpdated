import { PageTitle } from "@/components/common/page-title";
import { Box, createListCollection, Flex, HStack, Input, Stack } from "@chakra-ui/react";
import { Button } from "@/components/ui/button";
import { Divider } from "@/components/ui/divider";
import { PageBreadcrumb } from "@/components/ui/page-breadcrumb";
import { SectionBox } from "@/components/ui/section-box";
import { RHFInput, RHFSelect, RHFTextarea } from "@/components/ui/rhf-fields";
import { useForm } from "react-hook-form";
import { InputGroup } from "@/components/ui/input-group";

const CreateOkr = () => {
  const { control } = useForm();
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
                <span className="text-dark text-sm font-medium">Total weight</span>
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
          <PageTitle title='Key Results' fontSize='20px' />
          <Button variant="outline" children='Add Key Result' />
        </Box>
        <Divider my={0} />
        <SectionBox m={4}>
          hii
        </SectionBox>
      </SectionBox>

      <SectionBox p={0} mt={5}>
        <Box bg='#FAFBFD' p={4} roundedTop='12px'>
          <PageTitle title='Documents' fontSize='20px' />
        </Box>
        <Divider my={0} />
        <SectionBox m={4}>
          hii
        </SectionBox>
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
    { label: '%Percentage', value: 'percentage' },
    { label: 'Point based', value: 'points' },
  ]
})

export default CreateOkr;