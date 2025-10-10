import { Box, Stack } from "@chakra-ui/react";
import { PageTitle } from "@/components/common/page-title";
import MetricCard from "@/components/common/cards/metric-card";

const Reports = () => {
  return (
    <Box className='pt-6 h-[70vh]'>
      <Stack gap={4}>
        <PageTitle title='Reports' />
        <MetricCard cardData={cardData} />
      </Stack>
    </Box>
  );
};

const cardData = [
  {
    icon: '/icons/exit.svg',
    title: 'Ongoing Exits',
    number: 10,
    unitLabel: 'Persons',
    menu: true,
    trend: true,
    trendChange: '100%',
    trendText: 'vs last month',
  },
  {
    icon: '/icons/clock.svg',
    title: 'Exit History',
    number: 4,
    unitLabel: 'Persons',
    trend: true,
    trendChange: '20%',
    trendText: 'vs last month'
  },
  {
    icon: '/icons/file.svg',
    title: 'Exit Policy & Documents',
    number: 12,
    unitLabel: 'Policies & Docs',
    menu: true,
    link: true,
    linkText: 'View All'
  },
]

export default Reports;
