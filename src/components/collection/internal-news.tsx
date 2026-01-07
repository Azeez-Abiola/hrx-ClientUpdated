import { Box, Flex, HStack, Stack, Text } from "@chakra-ui/react"
import newsBg from "@/assets/bgs/news.png";
import { SectionBox } from "../ui/section-box";
import { Divider } from "../ui/divider";
import { Tag } from "../ui/tag";
import { Avatar } from "../ui/avatar";
import jerryImg from '/images/jerry.png'
import { Badge } from "../ui/badge";

export const InternalNews = () => {
  return (
    <SectionBox>
      <Flex className="justify-between">
        <HStack>
          <Text className="text-dark font-bold">Reminder: Notification for fi...</Text>
          <Badge variant='purple'>
            <Box w="6px" h="6px" rounded="full" bg='purple.600' />
            Internal News
          </Badge>
        </HStack>
        <HStack>
          <Text className="text-[#475467]">Monday, June 30, 2025</Text>
        </HStack>
      </Flex>
      <Box backgroundImage={`url(${newsBg})`} h='122px' mt={4} rounded='lg' />
      <Stack mt={3}>
        <Text className="text-[#475467]">Dear All,</Text>
        <Text className="text-[#475467]">
          Please be informed that FSDH will be carrying out an internal fire drill today, Monday, June 30, 2025, at 11:00 a.m., utilizing their temporary alarm system...
        </Text>
      </Stack>
      <Divider my={3} />
      <HStack wrap='wrap'>
        <Text className="font-bold text-[#475467]">Tags</Text>
        <Divider mx={1} my={0} orientation="vertical" h='20px' />
        {tagData.map((tag, i) => (
          <Tag startElement={<Avatar src={tag.avatar} w='16px' h='16px' />} closable bg='white' key={i} size='lg'>
            {tag.label}
          </Tag>
        ))}
      </HStack>
    </SectionBox>
  )
}

const tagData = [
  { avatar: jerryImg, label: 'Becky' },
  { avatar: jerryImg, label: 'Temitope' },
  { avatar: jerryImg, label: 'Ufuoma' },
  { avatar: jerryImg, label: 'Chiamaka' },
  { avatar: jerryImg, label: 'Funke' },
  { avatar: jerryImg, label: 'Edem' },
]