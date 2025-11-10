import { useState } from "react";
import { Flex } from "@chakra-ui/react";
import { PageTitle } from "@/components/common/page-title";
import MetricCard from "@/components/common/cards/metric-card";
import DateRangePicker from '@/components/ui/date-range-picker';
import { SearchInput } from "@/components/ui/search-input";
import { Divider } from "@/components/ui/divider";
import { useNavigate } from "react-router-dom";

const PerformanceManagement = () => {
  const [dateRange, setDateRange] = useState({ startDate: '', endDate: '' });
  const navigate = useNavigate()

  return (
    <>
      <Flex justify='space-between' py={6}>
        <PageTitle title='Reports' />
        <DateRangePicker value={dateRange} onChange={setDateRange} />
      </Flex>

      <MetricCard cardData={cardData} />

      <Flex justify='space-between' mt={10} mb={6}>
        <PageTitle title='Departments' fontSize='20px' />
        <SearchInput />
      </Flex>

      <Divider />
      <div className='mt-8 cursor-pointer' onClick={() => navigate('details/department')}>
        <MetricCard cardData={deptData} defaultWidth='286px' />
      </div>
    </>
  );
};

const cardData = [
  {
    title: 'OKR Completion Rate',
    isTitleBold: true,
    number: '45%',
    menu: true,
    graph: true,
    trend: true,
    trendChange: '75%',
    trendText: 'vs last month',
  },
  {
    icon: '/icons/trend.svg',
    subText: 'Next Appraisal Date',
    button: true,
    buttonText: 'Set Appraisal Date',
    date: '28th June, 2025'
  },
  {
    title: 'Views 24 hours',
    isTitleBold: true,
    number: '2,000',
    graph: true,
    trend: true,
    trendChange: '100%',
    trendText: 'vs last month',
    menu: true
  },
];

const deptData = [
  {
    icon: '/icons/meta.svg',
    title: 'Tech Hub',
    isTitleBold: true,
    subText: 'Innovation through access',
  },
  {
    icon: '/icons/meta.svg',
    title: 'Legal and Regulatory',
    isTitleBold: true,
    subText: 'Innovation through access'
  },
  {
    icon: '/icons/stacks.svg',
    title: 'Investor Relations',
    isTitleBold: true,
    subText: 'Effective LLM'
  },
  {
    icon: '/icons/meta.svg',
    title: 'Admin and Facilities',
    isTitleBold: true,
    subText: 'Innovation through access'
  },
  {
    icon: '/icons/meta.svg',
    title: 'Admin and Facilities',
    isTitleBold: true,
    subText: 'Innovation through access'
  },
  {
    icon: '/icons/stacks.svg',
    title: 'Human Resources',
    isTitleBold: true,
    subText: 'Effective LLM'
  },
  {
    icon: '/icons/meta.svg',
    title: 'Corporate Affairs',
    isTitleBold: true,
    subText: 'Innovation through access'
  },
  {
    icon: '/icons/meta.svg',
    title: 'Finance',
    isTitleBold: true,
    subText: 'Innovation through access'
  },
  {
    icon: '/icons/stacks.svg',
    title: 'Risk and Compliance',
    isTitleBold: true,
    subText: 'Innovation through access'
  },
  {
    icon: '/icons/meta.svg',
    title: 'Tech Hub',
    isTitleBold: true,
    subText: 'Innovation through access'
  },
  {
    icon: '/icons/meta.svg',
    title: 'Investment',
    isTitleBold: true,
    subText: 'Innovation through access'
  },
  {
    icon: '/icons/stacks.svg',
    title: 'Internal Audit',
    isTitleBold: true,
    subText: 'Effective LLM'
  },
  {
    icon: '/icons/meta.svg',
    title: 'Talent Strategy',
    isTitleBold: true,
    subText: 'Innovation through access'
  },
]

export default PerformanceManagement;
