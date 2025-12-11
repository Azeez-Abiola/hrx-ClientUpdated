import { CodeOfConductDisclosure } from "@/components/collection/disclosures";
import { PageTitle } from "@/components/ui/page-title"
import { Button, MoreButton } from "@/components/ui/button";
import { Divider } from "@/components/ui/divider"
import { FileUploadInput } from "@/components/ui/file-upload";
import { SectionBox } from "@/components/ui/section-box"
import { openPdfInNewTab } from "@/utils/lib";
import { StepProps } from "@/utils/model";
import { Flex, HStack, Text, Box } from "@chakra-ui/react";

export const Documents = ({ goBack, goNext }: StepProps) => {
  const docs = [
    {
      title: 'UACN Code of Business Conduct',
      pdfFile: 'UACN_Code_of_Business_Conduct_July_2023.pdf',
      bg: '/bgs/code-of-conduct.png'
    },
    {
      title: 'UACN Employee Handbook',
      pdfFile: 'UACN_Employee_Handbook_2021.pdf',
      bg: '/bgs/employee-handbook.png'
    },
  ]
  return (
    <>
      <PageTitle title='Onboarding Documents' subText='Carefully read the onboarding documents below.' fontWeight='medium' />
      <Divider />
      <SectionBox bg='#F9FAFB' className="flex wrap gap-4">
        {docs.map((doc, index) => (
          <SectionBox onClick={() => openPdfInNewTab(doc.pdfFile)} key={index} className="p-0 cursor-pointer h-[322px] w-full relative" bgImage={`url(${doc.bg})`} bgSize='cover' bgRepeat='no-repeat'>
            <Box className="absolute bottom-0 left-0 w-full">
              <Divider my={0} />
              <Flex justify='space-between' className="bg-white p-3" roundedBottom='lg'>
                <HStack>
                  <img src='/icons/pdf.png' />
                  <Text className="text-dark">{doc.title}</Text>
                  <Text className='text-[#475467]'> </Text>
                </HStack>
                <MoreButton />
              </Flex>
            </Box>
          </SectionBox>
        ))}
      </SectionBox>
      <Divider />
      <CodeOfConductDisclosure />
      <FileUploadInput orientation="vertical" w='500px' label='Attach your signature.' />
      <Divider />
      <Flex justify='flex-end' gap={3} mt={4}>
        <Button variant='outline' children='Back' onClick={goBack} />
        <Button children='Finish' onClick={goNext} />
      </Flex>
    </>
  )
}