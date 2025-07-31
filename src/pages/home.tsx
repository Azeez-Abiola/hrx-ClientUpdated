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
      <BasicCard cardData={cardData} />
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
const users = [
  "/images/admin.png",
  "/images/anthony.png",
  "/images/boss.png",
  "/images/debira.png",
  "/images/jerry.png",
  "/images/micheal.png",
  "/images/moshoud.png",
  "/images/saturday.png",
  "/images/taiwo.png",
  "/images/temara.png",
  "/images/teni.png",
]

const cardData = [
  {
    icon: "/icons/complatedinterviewicon.svg",
    title: "Completed Interviews",
    number: 18,
  },
  {
    icon: "/icons/candidateassesmentsicon.svg",
    title: "Candidate Assessments",
    number: 12,
    button: true,
  },
  {
    icon: "/icons/topsourceapplicantsicon.svg",
    title: "Top Source of Applicants",
    number: 8,
  },
  {
    icon: "/icons/recentusericon.svg",
    title: "Recent Hires",
    number: 10,
    users,
  },
]
export default Home
