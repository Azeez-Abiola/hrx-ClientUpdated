import { useForm } from "react-hook-form"
import { PageTitle } from "@/components/common/page-title"
import { Divider } from "@/components/ui/divider"
import { RHFInput, RHFSelect, RHFTextarea } from "@/components/ui/rhf-fields"
import { createListCollection, Flex, HStack, Input, Stack, Text } from "@chakra-ui/react"
import { Button } from "@/components/ui/button"
import { InputGroup } from "@/components/ui/input-group"
import { Avatar } from "@/components/ui/avatar"

export const Profile = () => {
  const { control } = useForm();

  return (
    <>
      <PageTitle
        title='Profile Settings'
        fontSize='18px'
        subText='Please enter your current password to change your password'
      />
      <Divider />

      <Flex justify='space-between' w='795px'>
        <HStack gap='5rem'>
          <PageTitle
            title='Your photo'
            fontSize='14px'
            subText='This will be displayed on your profile.'
          />
          <Avatar name='JD' src='/images/anthony.png' w='64px' h='64px' />
        </HStack>

        <HStack gap={4}>
          <Text className="font-semibold text-[#475467]">Delete</Text>
          <Text className="font-semibold text-[#6941C6]">Update</Text>
        </HStack>
      </Flex >

      <Divider />

      <HStack justify='space-between' w='795px'>
        <Text className="font-semibold text-[#101828]">Employee Details</Text>
        <Stack gap={4}>
          <RHFInput name='id' label='Employee ID' orientation='vertical' readOnly placeholder='ID-2000345' control={control!} width='500px' />
          <RHFInput name='department' label='Department' orientation='vertical' readOnly placeholder='Tech Hub' control={control!} width='500px' />
        </Stack>
      </HStack>

      <Divider />

      <HStack justify='space-between' w='795px'>
        <Text className="font-semibold text-[#101828]">Line Manager</Text>
        <RHFInput name='line-manager' readOnly placeholder='Olivia Phoenix' control={control!} width='500px' />
      </HStack>

      <Divider />

      <HStack justify='space-between' w='795px'>
        <Text className="font-semibold text-[#101828]">Name Details</Text>
        <Stack gap={4}>
          <HStack>
            <RHFInput label='First Name' name='first-name' readOnly placeholder='Kareem' orientation='vertical' control={control!} width='245px' />
            <RHFInput label='Last Name' name='last-name' readOnly placeholder='Adetula' orientation='vertical' control={control!} width='245px' />
          </HStack>
          <RHFInput label='Middle Name' name='middle-name' readOnly placeholder='Vienna' orientation='vertical' control={control!} width='500px' />
        </Stack>
      </HStack>

      <Divider />

      <HStack justify='space-between' w='795px'>
        <Text className="font-semibold text-[#101828]">Contact Details</Text>
        <Stack gap={4}>
          <HStack>
            <Stack>
              <Text className="font-semibold text-[#101828] text-sm">Phone</Text>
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
                className='border border-[#D0D5DD] rounded-[8px] shadow-sm h-[3rem] w-[245px]'
              >
                <Input placeholder="903456789" readOnly className='ml-2' focusRing='none' />
              </InputGroup>
            </Stack>
            <Stack>
              <Text className="font-semibold text-[#101828] text-sm">Alt Phone</Text>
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
                className='border border-[#D0D5DD] rounded-[8px] shadow-sm h-[3rem] w-[245px]'
              >
                <Input placeholder="903456789" readOnly className='ml-2' focusRing='none' />
              </InputGroup>
            </Stack>
          </HStack>
          <HStack>
            <RHFInput label='Email' name='email' readOnly placeholder='t@t.com' orientation='vertical' control={control!} width='245px' />
            <RHFInput label='Alt Email' name='email' readOnly placeholder='n@n.com' orientation='vertical' control={control!} width='245px' />
          </HStack>
        </Stack>
      </HStack>

      <Divider />

      <HStack justify='space-between' w='795px'>
        <Text className="font-semibold text-[#101828]">Gender</Text>
        <RHFSelect name='gender' placeholder='Choose an option' control={control!} collection={gender} width='500px' />
      </HStack>

      <Divider />

      <HStack justify='space-between' w='795px'>
        <Text className="font-semibold text-[#101828]">State of Origin</Text>
        <Stack gap={4}>
          <RHFSelect readOnly label="Nigeria" name='country' placeholder='Nigeria' orientation='vertical' control={control!} collection={gender} width='500px' />
          <HStack>
            <RHFSelect readOnly label="State" name='state' placeholder='Kwara' orientation='vertical' control={control!} collection={gender} width='240px' />
            <RHFSelect readOnly label="Local Govt" name='lga' placeholder='Omu-Aran' orientation='vertical' control={control!} collection={gender} width='240px' />
          </HStack>
        </Stack>
      </HStack>

      <Divider />
      <HStack justify='space-between' w='795px'>
        <Text className="font-semibold text-[#101828]">State of Origin</Text>
        <Stack gap={4}>
          <RHFInput type='date' name='religion' label='Date of birth' orientation='vertical' control={control!} width='500px' />
          <RHFSelect readOnly name='place' label="Place of birth" control={control} orientation='vertical' collection={gender} placeholder="Lagos" />
        </Stack>
      </HStack>

      <Divider />
      <HStack justify='space-between' w='795px'>
        <Text className="font-semibold text-[#101828]">Religion</Text>
        <RHFInput name='religion' orientation='vertical' readOnly placeholder='Christian' control={control!} width='500px' />
      </HStack>

      <Divider />
      <HStack justify='space-between' w='795px'>
        <Text className="font-semibold text-[#101828]">Medical Details</Text>
        <Stack gap={4}>
          <RHFSelect readOnly name='blood-group' label="Blood Group" control={control} orientation='vertical' collection={bloodGroup} placeholder="B-" width='500px' />
          <RHFSelect readOnly name='genotype' label="Genotype" control={control} orientation='vertical' collection={genotype} placeholder="AS" width='500px' />
          <RHFTextarea name='allergies' readOnly label='Allergies' control={control} placeholder="Write here" orientation='vertical' />
          <RHFTextarea name='medical-history' readOnly label='Medical History' control={control} placeholder="Write here" orientation='vertical' />
        </Stack>
      </HStack>

      <Divider />
      <HStack justify='end' w='full'>
        <Button variant='ghost' children='Cancel' />
        <Button children='Save' />
      </HStack>
    </>
  );
}

const gender = createListCollection({
  items: [
    { label: 'Female', value: 'female' },
    { label: 'Male', value: 'male' },
    { label: 'Non-binary', value: 'non-binary' },
    { label: 'Prefer not to say', value: 'none' },
  ],
});

const bloodGroup = createListCollection({
  items: [
    { label: 'B+', value: 'B+' },
    { label: 'B-', value: 'B-' },
    { label: 'O-', value: 'O-' },
    { label: 'AB', value: 'AB' },
  ],
});

const genotype = createListCollection({
  items: [
    { label: 'AS', value: 'AS' },
    { label: 'AA', value: 'AA' },
    { label: 'SS', value: 'SS' },
    { label: 'SC', value: 'SC' },
  ],
})