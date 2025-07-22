import { Flex } from "@chakra-ui/react"
import { CardItem } from "./card-item"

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
    count: 18,
  },
  {
    icon: "/icons/candidateassesmentsicon.svg",
    title: "Candidate Assessments",
    count: 12,
    buttonText: "Create New",
  },
  {
    icon: "/icons/topsourceapplicantsicon.svg",
    title: "Top Source of Applicants",
    count: 8,
  },
  {
    icon: "/icons/recentusericon.svg",
    title: "Recent Hires",
    count: 10,
    avatars: users,
  },
]

const BasicCard = () => {
  return (
    <Flex bg="white" p={6} gap={6} wrap="wrap">
      {cardData.map((card, index) => (
        <CardItem key={index} {...card} />
      ))}
    </Flex>
  )
}

export default BasicCard
