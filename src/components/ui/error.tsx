import { VStack, Text } from "@chakra-ui/react"
import { MdOutlineRunningWithErrors } from "react-icons/md"

export const Error = () => {
  return (
    <VStack py={10}>
      <MdOutlineRunningWithErrors size={50} />
      <Text className='text-[#475467]'>Oops, something went wrong. Refresh and try again.</Text>
    </VStack>
  )
}