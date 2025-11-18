import { Flex, HStack } from "@chakra-ui/react";
import { PageTitle } from "@/components/common/page-title"
import { SearchInput } from "@/components/ui/search-input";
import { MoreButton } from "@/components/ui/button";
import { Divider } from "@/components/ui/divider";

const OngoingOnboarding = () => {
  return (
    <>
      <Flex justify='space-between'>
        <PageTitle title='Ongoing Onboarding' subText='List of all accepted applicants from the application phase' />
        <HStack>
          <SearchInput />
          <MoreButton />
        </HStack>
      </Flex>
      <Divider />
    </>
  )
}

export default OngoingOnboarding;