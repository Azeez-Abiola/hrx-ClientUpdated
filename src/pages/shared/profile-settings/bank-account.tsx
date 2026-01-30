import { useForm } from "react-hook-form"
import { createListCollection, HStack, Stack, Text } from "@chakra-ui/react"
import { PageTitle } from "@/components/ui/page-title"
import { Divider } from "@/components/ui/divider"
import { RHFInput, RHFNumberInput, RHFSelect } from "@/components/ui/rhf-fields/rhf-fields"

export const BankAccount = () => {
  const { control } = useForm();

  return (
    <>
      <PageTitle
        title='Bank Details'
        fontSize='18px'
        subText='Please enter your current password to change your password'
      />

      <Divider />
      <HStack justify='space-between' w='795px'>
        <Text className="font-semibold text-[#101828]">Bank Name</Text>
        <RHFInput
          name='bank-name'
          readOnly placeholder='Zenith Bank'
          control={control!}
          width='500px'
        />
      </HStack>

      <Divider />
      <HStack justify='space-between' w='795px'>
        <Text className="font-semibold text-[#101828]">Account Number</Text>
        <RHFNumberInput
          name='acct-number'
          readOnly placeholder='8967466621'
          control={control!}
          width='500px'
        />
      </HStack>

      <Divider />
      <HStack justify='space-between' w='795px'>
        <Text className="font-semibold text-[#101828]">Account Name</Text>
        <RHFInput
          name='bank-name'
          readOnly placeholder='Tamara Bode'
          control={control!}
          width='500px'
        />
      </HStack>

      <Divider />
      <HStack justify='space-between' w='795px'>
        <Text className="font-semibold text-[#101828]">PFA</Text>
        <Stack gap={3}>
          <RHFSelect
            name='pfa'
            label='PFA'
            placeholder='Select'
            control={control!}
            width='500px'
            collection={pfa}
            orientation="vertical"
          />
          <RHFNumberInput
            label="RSA Number"
            name='rsa-number'
            readOnly placeholder='8967466621'
            control={control!}
            width='500px'
          />
        </Stack>

      </HStack>
      <Divider />
    </>
  )
}

const pfa = createListCollection({
  items: [
    { label: 'Single', value: 'single' },
    { label: 'Married', value: 'married' },
    { label: 'Divorced', value: 'divorced' },
  ],
});