import { Flex, HStack } from "@chakra-ui/react";
import { PageTitle } from "@/components/common/page-title"
import { Button, MoreButton } from "@/components/ui/button";
import { SearchInput } from "@/components/ui/search-input";
import { FiFile } from "react-icons/fi";
import { Divider } from "@/components/ui/divider";

const PendingOnboarding = () => {
  return (
    <>
      <Flex justify='space-between'>
        <PageTitle title='Pending Onboarding' subText='List of all accepted applicants from the application phase' />
        <HStack>
          <SearchInput />
          <Button icon={<FiFile />}>
            View Onboarding Forms
          </Button>
          <MoreButton />
        </HStack>
      </Flex>
      <Divider />
    </>
  )
}

export default PendingOnboarding;