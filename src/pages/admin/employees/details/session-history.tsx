import { PageTitle } from "@/components/common/page-title";
import { MoreButton } from "@/components/ui/button";
import { Flex } from "@chakra-ui/react";

const SessionHistory = () => {

  return (
    <>
      <Flex justify='space-between' align='center'>
        <PageTitle title='Session History' subText='We’ll alert you via tamara@uacnplc.com if there is any unusual activity on your account.' fontSize='18px' />
        <MoreButton />
      </Flex>
    </>
  );
};

export default SessionHistory;