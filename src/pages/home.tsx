import { SettingsCards } from "@/components/common/cards/settings-cards";
import type { Staff } from "@/utils/model";
import Avatar from "@/assets/images/avatar.png";
import { TableData } from "@/components/common/table";
import BasicCard from "@/components/common/cards/basic-card";
import { Flex, Stack } from "@chakra-ui/react";
import { PageTitle } from "@/components/common/page-title";

function Home() {
  return (
    <Stack gap={8}>
      <Flex>
        <PageTitle title="Dashboard" subText="Seamlessly manage the entire system by going through each." />
      </Flex>

      <SettingsCards staff={staff} />
      <TableData />
      <BasicCard />
    </Stack>
  );
}

const staff: Staff = {
  profilePicture: Avatar,
  name: "Recruitment Team",
  email: "recruitment@uacnplc.com",
  phoneNumber: "+234 903 242 9938",
};

export default Home;