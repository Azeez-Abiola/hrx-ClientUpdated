import { SettingsCards } from "@/components/common/cards/settings-cards"
import type { Staff } from "@/utils/model"
import Avatar from "@/assets/images/avatar.png"
import DataTable from "@/components/common/table/table"
import BasicCard from "@/components/common/cards/basic-card"
import { useColumns } from "@/components/common/table/columns"
import { data } from "@/utils/data"
import { Flex, Stack } from "@chakra-ui/react"
import { PageTitle } from "@/components/common/page-title"
import { Button } from "@/components/ui/button"

function Home() {
  const columns = useColumns()
  return (
    <Stack gap={8}>
      <Flex>
        <PageTitle
          title="Dashboard"
          subText="Seamlessly manage the entire system by going through each."
        />
      </Flex>

      <SettingsCards staff={staff} />
      <BasicCard />
      <DataTable columns={columns} data={data} />
      <Button className="bg-red-600" variant="primary" size="lg">
        Kill
      </Button>
    </Stack>
  )
}

const staff: Staff = {
  profilePicture: Avatar,
  name: "Recruitment Team",
  email: "recruitment@uacnplc.com",
  phoneNumber: "+234 903 242 9938",
}

export default Home
