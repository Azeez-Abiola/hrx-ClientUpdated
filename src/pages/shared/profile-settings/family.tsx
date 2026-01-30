import { useForm } from "react-hook-form"
import { PageTitle } from "@/components/ui/page-title"
import { Divider } from "@/components/ui/divider"
import { RHFInput, RHFNumberInput, RHFSelect } from "@/components/ui/rhf-fields/rhf-fields"
import { createListCollection, Flex, HStack, Input, Stack, Text } from "@chakra-ui/react"
import { InputGroup } from "@/components/ui/input-group"
import { Button } from "@/components/ui/button"

export const Family = () => {
  const { control } = useForm();

  return (
    <>
      <PageTitle
        title='Family Details'
        fontSize='18px'
        subText='Please enter your current password to change your password' />
      <Divider />

      <HStack justify='space-between' w='795px'>
        <Text className="font-semibold text-[#101828]">Marital Status</Text>
        <Stack gap={4}>
          <RHFInput
            name='title'
            label='Title'
            orientation='vertical'
            readOnly placeholder='Miss'
            control={control!}
            width='500px'
          />
          <RHFSelect
            name='status'
            label='Marital Status'
            placeholder='Choose an option'
            orientation='vertical'
            control={control!}
            collection={maritalStatus}
            width='500px'
          />
        </Stack>
      </HStack>
      <Divider />

      <HStack justify='space-between' w='795px'>
        <Text className="font-semibold text-[#101828]">Mother's Maiden Name</Text>
        <RHFInput
          name='mother'
          readOnly placeholder='Adeyemi'
          control={control!}
          width='500px'
        />
      </HStack>
      <Divider />

      <HStack justify='space-between' w='795px'>
        <Text className="font-semibold text-[#101828]">Spouse's Name</Text>
        <RHFInput
          name='spouse'
          readOnly placeholder='Jayden'
          control={control!}
          width='500px'
        />
      </HStack>

      <Divider />
      <HStack justify='space-between' w='795px'>
        <Text className="font-semibold text-[#101828]">Spouse's Phone Number</Text>
        <InputGroup startElement="+234"
          startElementProps={{
            bg: 'transparent',
            color: 'gray.400',
            px: 3,
            borderRight: '1px solid',
            borderColor: 'gray.300',
            fontWeight: 'medium',
            fontSize: 'sm',
          }}
          className='border border-[#D0D5DD] rounded-[8px] shadow-sm h-[3rem] w-[500px]'
        >
          <Input placeholder="" readOnly className='ml-2' focusRing='none' />
        </InputGroup>
      </HStack>

      <Divider />
      <HStack justify='space-between' w='795px'>
        <Text className="font-semibold text-[#101828]">No of Children</Text>
        <RHFNumberInput
          name='kids'
          readOnly placeholder='4'
          control={control!}
          width='500px'
        />
      </HStack>

      <Divider />
      <HStack justify='space-between' w='795px'>
        <Text className="font-semibold text-[#101828]">Next of Kin Details</Text>
        <Stack gap={3}>
          <RHFInput
            name='address'
            label='Address'
            orientation="vertical"
            readOnly placeholder='No 2, somethong something'
            control={control!}
            width='500px'
          />
          <HStack>
            <RHFSelect
              name='city'
              label='City'
              placeholder='Choose an option'
              orientation='vertical'
              control={control!}
              collection={maritalStatus}
              width='244px'
            />
            <RHFSelect
              name='state'
              label='State'
              placeholder='Choose an option'
              orientation='vertical'
              control={control!}
              collection={maritalStatus}
              width='244px'
            />
          </HStack>
        </Stack>
      </HStack>

      <Divider />
      <Flex justify='end' gap={3}>
        <Button children='Cancel' variant='outline' />
        <Button children='Save' />
      </Flex>
    </>
  )
}

const maritalStatus = createListCollection({
  items: [
    { label: 'Single', value: 'single' },
    { label: 'Married', value: 'married' },
    { label: 'Divorced', value: 'divorced' },
  ],
});