import { Box, Heading, Image, Text, VStack } from "@chakra-ui/react"
import { ProgressBar, ProgressRoot } from "./progress"

export const PageLoader = () => {
  return (
    <Box className='bg-white h-[100vh] flex items-center justify-center z-100'>
      <VStack gap={10}>
        <Image src='/logo.svg' w='97px' />
        <Heading className='text-dark font-bold text-[48px]'>1879</Heading>
        <ProgressRoot w='320px' h='14px' value={null} colorPalette='purple'>
          <ProgressBar rounded='xl' />
        </ProgressRoot>
      </VStack>
    </Box>
  )
};

export const SectionLoader = ({ section }: { section: string }) => {
  return (
    <VStack gap={3} py={4}>
      <Text className='text-dark font-semibold'>Fetching {section}...</Text>
      <ProgressRoot w='320px' h='14px' value={null} colorPalette='purple'>
        <ProgressBar rounded='xl' />
      </ProgressRoot>
    </VStack>
  )
}