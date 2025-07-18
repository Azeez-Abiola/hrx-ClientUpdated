import { SettingsCards } from "@/components/common/cards/settings-cards"
import type { Staff } from "@/utils/model"
import Avatar from "@/assets/images/avatar.png"
import { TableData } from "@/components/common/table"
import BasicCard from "@/components/common/cards/basic-card"
import PaginationList from "@/components/common/pagination-list"

function Home() {
  return (
    <>
      <SettingsCards staff={staff} />
      <TableData />
      <BasicCard />
      <PaginationList />
    </>
  )
}

const staff: Staff = {
  profilePicture: Avatar,
  name: "Recruitment Team",
  email: "recruitment@uacnplc.com",
  phoneNumber: "+234 903 242 9938",
}

export default Home
