import { UserAvatars } from "@/components/collection/user-avatars";
import MetricCard from "@/components/common/cards/metric-card";
import { PageTitle } from "@/components/common/page-title";
import { Button, DownloadCsvButton } from "@/components/ui/button";
import { SearchInput } from "@/components/ui/search-input";
import { users } from "@/utils/data";
import { Box, HStack, Icon } from "@chakra-ui/react";
import { TbChevronDown, TbChevronUp } from "react-icons/tb";
import { LeaveRequestTable } from "./leave-request-table";

const Leave = () => {
  return <>
    <PageTitle title='Leave Management System' />
    <MetricCard cardData={cardData} />

    <Box bg='white' border='1px solid #EAECF0' my={8} rounded='16px' px={6} py={4}>
      <HStack justifyContent={'space-between'}>
        <PageTitle title='Active Leaves' subText='List of employees currently on leave' fontSize={'18px'} />
        <HStack>
          <SearchInput />
          <DownloadCsvButton onClick={() => ''} />
          <Button variant="ghost"><UserAvatars maxVisible={3} users={users} /><TbChevronDown /></Button>
        </HStack>
      </HStack>
    </Box>

    <Box bg='white' border='1px solid #EAECF0' rounded='16px' px={6} py={4}>
      <HStack justifyContent={'space-between'}>
        <PageTitle title='Leave Requests' subText='List of employees currently on leave' fontSize={'18px'} />
        <HStack>
          <SearchInput />
          <DownloadCsvButton onClick={() => ''} />
          <Button variant="ghost" className="h-[40px] w-[45px]">
            <Icon>
              <TbChevronUp className="size-5" size={'20px'} />
            </Icon></Button>
        </HStack>
      </HStack>
      <LeaveRequestTable />
    </Box>

  </>;
};

export default Leave;

const cardData = [
  {
    icon: '/icons/monitor.svg',
    title: 'Persons on leave',
    number: 4,
    unitLabel: 'Persons',
    users,
  },
  {
    icon: '/icons/employees.svg',
    title: 'Leave Requests',
    number: 4,
    unitLabel: 'Persons',
    trend: true,
    trendChange: '75%',
    trendText: 'vs last month',
    menu: true
  },
  {
    icon: '/icons/file.svg',
    title: 'Leave Policies',
    number: 6,
    unitLabel: 'Policies',
    link: true,
    linkText: 'View All',
    linkUrl: '/admin/leave/leave-policies'
  }
]