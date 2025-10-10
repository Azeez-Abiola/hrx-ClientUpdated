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
      <MetricCard cardData={cardData} defaultWidth='335px' />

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
    icon: '/icons/hiring-requests.svg',
    title: 'Hiring Requests',
    number: 12,
    users,
    menu: true
  },
  {
    icon: '/icons/briefcase.svg',
    title: 'New Applicants',
    number: 462,
    menu: true,
    graph: true,
    trend: true,
    trendChange: '40%',
    trendText: 'vs last...',
  },
  {
    icon: '/icons/briefcase-check.svg',
    title: 'Invited Applicants',
    number: 20,
    menu: true,
    graph: true,
    trend: true,
    trendChange: '10%',
    trendText: 'vs last...',
  },
  {
    icon: '/icons/briefcase-plain.svg',
    title: 'Total Interviews',
    number: 27,
    menu: true
  },
  {
    icon: '/icons/completed-interviews.svg',
    title: 'Completed Interviews',
    number: 18,
    menu: true
  },
  {
    icon: '/icons/file.svg',
    title: 'Candidate Assessments',
    number: 12,
    button: true,
    buttonText: 'Create New',
    menu: true
  },
  {
    icon: '/icons/recent-users.svg',
    title: 'Recent Hires',
    number: 10,
    users,
    menu: true
  },
  {
    icon: '/icons/top-source.svg',
    title: 'Top Source of Applicants',
    number: 8,
    menu: true
  },
];

export default Dashboard;
