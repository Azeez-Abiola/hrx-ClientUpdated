import { useForm } from "react-hook-form";
import { Flex, Box, HStack, Text, Stack, Image } from "@chakra-ui/react";
import { Button, MoreButton } from "@/components/ui/button";
import { PageTitle } from "@/components/ui/page-title";
import { PageBreadcrumb } from "@/components/ui/page-breadcrumb";
import { FiEdit } from "react-icons/fi";
import { Divider } from "@/components/ui/divider";
import { SectionBox } from "@/components/ui/section-box";
import { InlineProgress } from "@/components/ui/inline-progress";
import { RHFInput, RHFTextarea } from "@/components/ui/rhf-fields/rhf-fields";
import pdfIcon from '/icons/pdf.png'
import { DataTable } from "@/components/ui/data-table";
import { KeyResultsList } from "@/utils/data";
import { useColumns } from "./columns";

const Objective = () => {
  const { control } = useForm()
  const columns = useColumns()
  return (
    <>
      <PageBreadcrumb
        py={4}
        items={[
          { label: 'Performance', to: '/user/performance' },
          { label: 'Objective', isCurrent: true },
        ]}
      />
      <Flex justify='space-between' align='center'>
        <PageTitle fontWeight="semibold" title='Dulux E-commerce Solution' subText="Manage the key results under this objective" />
        <Button icon={<FiEdit />} variant="outline">
          Edit Objective
        </Button>
      </Flex>
      <Divider my={4} />
      <SectionBox p={0}>
        <Box bg='#FAFBFD' p={4} roundedTop='12px' className="flex items-center justify-between">
          <PageTitle fontWeight="semibold" title='Objective' fontSize='20px' />
          <HStack gap={3}>
            <Text className='text-dark'>Start Date: <b>4th Jan, 2025</b></Text>
            <Divider my={0} orientation="vertical" h='36px' />
            <Text className='text-dark'>End Date: <b className="text-red-600">28th June, 2025</b></Text>
            <Divider my={0} orientation="vertical" h='36px' />
            <InlineProgress w='247px' value='16/30%' rangeProps={{ bg: "#00732A" }} showPercent border="1px solid #EAECF0" h='36px' />
          </HStack>
        </Box>
        <Divider my={0} />
        <Stack gap={3} p={5}>
          <RHFInput
            label="Objective"
            placeholder="Design and prototyping"
            name='objective'
            control={control}
            orientation="vertical"
            readOnly
          />
          <RHFTextarea
            label="Description"
            placeholder="Conducting user and market research through surveys, interviews, and data analysis to gather insights that will inform the design process."
            name='description'
            control={control}
            orientation="vertical"
            readOnly
          />
        </Stack>
      </SectionBox>

      <SectionBox p={0} mt={5}>
        <Box bg='#FAFBFD' p={4} roundedTop='12px' className="flex items-center justify-between">
          <PageTitle title='Key Results' fontSize='20px' />
        </Box>
        <Divider my={0} />
        <SectionBox >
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
            <MoreButton />
          </SectionBox>
          <SectionBox className="flex items-center justify-between">
            <HStack>
              <Image src={pdfIcon} />
              <Stack gap={0}>
                <Text className="text-[#344054] font-medium font-sm">Tech design requirements.pdf</Text>
                <Text className="text-[#475467] font-sm">200 KB – 100% uploaded</Text>
              </Stack>
            </HStack>
            <MoreButton />
          </SectionBox>
        </Stack>
      </SectionBox>
    </>
  )
}

export default Objective;