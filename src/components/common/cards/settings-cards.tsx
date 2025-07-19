import { Center, Flex, HStack, Image, Text } from "@chakra-ui/react"
import { TbPhone, TbMail } from "react-icons/tb"
import type { Staff } from "@/utils/model"

interface StaffDetails {
  staff: Staff
}

export const SettingsCards = ({ staff }: StaffDetails) => {
  return (
    <Flex
      direction={"column"}
      w={"369.33px"}
      p={"20px"}
      rounded={"12px"}
      borderColor={"#EAECF0"}
      borderWidth={"thin"}
    >
      <HStack>
        <Image className="size-[40px]" src={staff.profilePicture} />
        <Text ml={2} fontSize={"18px"} fontWeight={"medium"}>
          {staff.name}
        </Text>
      </HStack>
      <HStack color={"dark.700"} mt={3}>
        <Center
          className="size-[28px] rounded-sm"
          borderColor={"#EAECF0"}
          borderWidth={"thin"}
        >
          <TbMail size={"14px"} />
        </Center>
        <Text fontSize={"14px"}>{staff.email}</Text>
      </HStack>
      <HStack color={"dark.700"} mt={1}>
        <Center
          className="size-[28px] rounded-sm"
          borderColor={"#EAECF0"}
          borderWidth={"thin"}
        >
          <TbPhone size={"14px"} />
        </Center>
        <Text fontSize={"14px"}>{staff.phoneNumber}</Text>
      </HStack>
    </Flex>
  )
}
