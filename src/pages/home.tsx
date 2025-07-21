import { SettingsCards } from "@/components/common/cards/settings-cards"
import type { Staff } from "@/utils/model"
import Avatar from "@/assets/images/avatar.png"
import { TableData } from "@/components/common/table"
import BasicCard from "@/components/common/cards/basic-card"
import HiringRequests from "@/components/common/cards/hiring-requests"

function Home() {
  return (
    <>
      <SettingsCards staff={staff} />
      <TableData />
      <BasicCard cardData={cardData}/>
      <HiringRequests/>
    </>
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
];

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
];
export default Home
