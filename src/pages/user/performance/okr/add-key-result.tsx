import { Box, createListCollection, Flex, HStack, Image, Input, Stack, Text } from "@chakra-ui/react"
import { CloseButton } from "@/components/ui/close-button"
import bgCircles from '/bgs/circles.png'
import { PageTitle } from "@/components/ui/page-title"
import { RHFInput, RHFSelect, RHFTextarea } from "@/components/ui/rhf-fields/rhf-fields"
import { useForm } from "react-hook-form"
import { Button } from "@/components/ui/button"
import { InputGroup } from "@/components/ui/input-group"

export const AddKeyResult = () => {
  const { control } = useForm();

  return (
    <Box bg='white' bgImage={`url(${bgCircles})`} bgRepeat='no-repeat' p={6} rounded='12px'>
      <Flex justifyContent='space-between'>
        <Image src='/icons/key-result.svg' alt='key result' />
        <CloseButton />
      </Flex>
      <PageTitle title="Add Key Result" fontSize='18px' py={4} />
      <Stack gap={4}>
        <RHFInput
          label="Key Result"
          placeholder="Design and prototyping"
          name='key-result'
          control={control}
          orientation="vertical"
        />
        <RHFTextarea
          label="Key Result Description"
          placeholder="Conducting user and market research through surveys, interviews, and data analysis to gather insights that will inform the design process."
          name='key-result-description'
          control={control}
          orientation="vertical"
        />
        <Stack>
          <Text className="text-dark text-sm font-medium">Total Weight</Text>
          <InputGroup
            className='bg-white border border-[#D0D5DD] h-[3rem] rounded-[8px] pl-3'
          >
            <>
              <Input name='weight' readOnly placeholder='10' w='full' focusRing='none' />
              <RHFSelect bg='#F9FAFB' control={control} name="weight" collection={weightTypes} placeholder="%Percentage" width='200px' />
            </>
          </InputGroup>
          <span className="text-[#475467] text-xs"> 25% weight remaining</span>
        </Stack>
        <RHFTextarea
          label="Comments"
          placeholder="Say something.."
          name='comments'
          control={control}
          orientation="vertical"
        />
        <HStack mt={6}>
          <Button variant="outline" size='lg'>Cancel</Button>
          <Button variant="purple" size='lg'>Save</Button>
        </HStack>
      </Stack>
    </Box>
  )
}

const weightTypes = createListCollection({
  items: [
    { label: '% Percentage', value: 'percentage' },
    { label: '# Number', value: 'points' },
    { label: 'Rating Scale', value: 'rating-scale' },
    { label: 'Yes/No', value: 'yes/no' },
  ]
})