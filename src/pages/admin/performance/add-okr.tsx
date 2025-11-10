import { PageTitle } from "@/components/common/page-title"
import { CloseButton } from "@/components/ui/close-button"
import { Box, Center, Flex } from "@chakra-ui/react"

export const AddOkr = () => {
  return (
    <Box bg='white'>
      <Flex>
        <PageTitle title='Add OKR' fontSize='18px' />
        <CloseButton />
      </Flex>
      <Center>Objective</Center>
    </Box>
  )
}