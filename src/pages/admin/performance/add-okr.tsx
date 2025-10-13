import { PageTitle } from "@/components/common/page-title"
import { Box, Center, CloseButton, Flex } from "@chakra-ui/react"

export const AddOkr = () => {
  return (
    <Box bg='white'>
      <Flex>
        <PageTitle title='Add OKR' fontSize='18px' />
        <CloseButton color='gray.300' />
      </Flex>
      <Center>Objective</Center>
    </Box>
  )
}