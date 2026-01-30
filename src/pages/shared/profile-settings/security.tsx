import { useForm } from "react-hook-form"
import { Flex, HStack, Stack, Text } from "@chakra-ui/react"
import { PageTitle } from "@/components/ui/page-title"
import { Divider } from "@/components/ui/divider"
import { RHFInput } from "@/components/ui/rhf-fields/rhf-fields"
import { Button, MoreButton } from "@/components/ui/button"

export const Security = () => {
  const { control } = useForm()
  return (
    <>
      <PageTitle
        title='Password'
        fontSize='18px'
        subText='Please enter your current password to change your password' />

      <Divider />

      <HStack justify='space-between' w='795px'>
        <Text className="font-semibold text-[#101828]">Current password</Text>
        <RHFInput
          name='password'
          readOnly placeholder='******'
          type="password"
          control={control!}
          width='500px'
        />
      </HStack>
      <Divider />

      <HStack justify='space-between' w='795px'>
        <Text className="font-semibold text-[#101828]">New password</Text>
        <Stack>
          <RHFInput
            name='password'
            placeholder='******'
            type="password"
            control={control!}
            width='500px'
          />
          <span className="text-xs text-[#475467]">Your new password must be more than 8 characters.</span>
        </Stack>
      </HStack>
      <Divider />

      <HStack justify='space-between' w='795px'>
        <Text className="font-semibold text-[#101828]">Confirm new password</Text>
        <RHFInput
          name='password'
          placeholder='******'
          type="password"
          control={control!}
          width='500px'
        />
      </HStack>

      <Divider />
      <Flex justify='end' gap={3}>
        <Button children='Cancel' variant='outline' />
        <Button children='Update password' />
      </Flex>

      <Flex justify='space-between' align='center' my={5}>
        <PageTitle
          title='Where you’re logged in'
          subText={`We’ll alert you via t@t.com if there is any unusual activity on your account.`}
          fontSize='18px'
        />
        <MoreButton />
      </Flex>
      <Divider />
      <HStack>
        <img src='/icons/phone-gray.svg' alt='phone' />
        <Stack gap={0}>
          <Text color='#344054' className="font-medium">iPhone 17 Pro Max</Text>
          <Text color='#344054' className="text-xs">Lagos, Nigeria • 22 Jan at 10:40am</Text>
        </Stack>
      </HStack>
      <Divider />
    </>
  )
}