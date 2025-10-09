import { useState } from 'react';
import { Flex, Stack } from '@chakra-ui/react';
import { PageTitle } from '@/components/common/page-title';
import HiringRequestsTable from '@/components/hiring-requests/table';
import DateRangePicker from '@/components/ui/date-range-picker';
import MetricCard from '@/components/common/cards/metric-card';

const Dashboard = () => {
  const [dateRange, setDateRange] = useState({ startDate: '', endDate: '' });

  return (
    <Stack gap={4}>
      <Flex justify='space-between'>
        <PageTitle title='Dashboard' />
        <DateRangePicker value={dateRange} onChange={setDateRange} />
      </Flex>

      <MetricCard cardData={cardData} />

      <HiringRequestsTable />


    </Stack>
  );
};

const users = [
  '/images/admin.png',
  '/images/anthony.png',
  '/images/boss.png',
  '/images/debira.png',
  '/images/jerry.png',
  '/images/micheal.png',
  '/images/moshoud.png',
  '/images/saturday.png',
  '/images/taiwo.png',
  '/images/temara.png',
  '/images/teni.png',
];

const cardData = [
  {
    icon: '/icons/users.svg',
    title: 'Employees',
    number: 360,
    users,
  },
  {
    icon: '/icons/briefcase.svg',
    title: 'Open Applicants',
    number: 12,
  },
  {
    icon: '/icons/umbrella.svg',
    title: 'Leave Requests',
    number: 32,
  },
  {
    icon: '/icons/document.svg',
    title: 'Policies & Document',
    number: 12,
    button: true,
  },
];

export default Dashboard;
