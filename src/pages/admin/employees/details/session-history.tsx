import { PageTitle } from "@/components/common/page-title";
import { MoreButton } from "@/components/ui/button";
import { Divider } from "@/components/ui/divider";
import { Box, Flex, HStack, Text } from "@chakra-ui/react";

interface SessionHistoryItemProps {
  icon: string;
  device: string;
  placeDateTime: string;
}

const SessionHistoryItem = ({ icon, device, placeDateTime }: SessionHistoryItemProps) => {
  return (
    <Box>
      <Divider />
      <Flex justify='space-between' py={5}>
        <HStack>
          <img src={icon} alt={icon} />
          <Text color='#344054'>{device}</Text>
        </HStack>
        <Text color='#344054'>{placeDateTime}</Text>
      </Flex>
    </Box>
  )
}

const SessionHistory = () => {

  return (
    <>
      <Flex justify='space-between' align='center' mb={5}>
        <PageTitle title='Session History' subText='We’ll alert you via kareem@uacnplc.com if there is any unusual activity on your account.' fontSize='18px' />
        <MoreButton />
      </Flex>

      {sessions.map((s, index) => (
        <SessionHistoryItem key={index} icon={s.icon} device={s.device} placeDateTime={s.location} />
      ))}
    </>
  );
};

const sessions = [
  {
    icon: '/icons/monitor-gray.svg',
    device: '2018 Macbook Pro 15-inch',
    location: 'Ikeja, Lagos Nigeria • 22 Jan at 10:40am'
  },
  {
    icon: '/icons/phone-gray.svg',
    device: '2018 Macbook Pro 15-inch',
    location: 'Ikeja, Lagos Nigeria • 22 Jan at 10:40am'
  },
  {
    icon: '/icons/monitor-gray.svg',
    device: '2018 Macbook Pro 15-inch',
    location: 'Ikeja, Lagos Nigeria • 22 Jan at 10:40am'
  },
  {
    icon: '/icons/phone-gray.svg',
    device: '2018 Macbook Pro 15-inch',
    location: 'Ikeja, Lagos Nigeria • 22 Jan at 10:40am'
  },
  {
    icon: '/icons/phone-gray.svg',
    device: '2018 Macbook Pro 15-inch',
    location: 'Ikeja, Lagos Nigeria • 22 Jan at 10:40am'
  },
  {
    icon: '/icons/monitor-gray.svg',
    device: '2018 Macbook Pro 15-inch',
    location: 'Ikeja, Lagos Nigeria • 22 Jan at 10:40am'
  },
]

export default SessionHistory;