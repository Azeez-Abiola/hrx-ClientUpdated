import { useEffect, useMemo, useState } from "react";
import { Flex, HStack } from "@chakra-ui/react";
import { PageTitle } from "@/components/ui/page-title";
import MetricCard from "@/components/common/cards/metric-card";
import DateRangePicker from '@/components/ui/date-range-picker';
import { SearchInput } from "@/components/ui/search-input";
import { Divider } from "@/components/ui/divider";
import { useNavigate } from "react-router-dom";
import { FaPlus } from "react-icons/fa6";
import useDepartmentStore from "@/store/department";
import { SectionLoader } from "@/components/ui/loader";
import { Error } from '@/components/ui/error';
import { Modal } from "@/components/ui/modal";
import { AddDepartment } from "./department/add-dept";
import usePerformanceStore from "@/store/performance";

const PerformanceManagement = () => {
  const navigate = useNavigate()
  const [dateRange, setDateRange] = useState({ startDate: '', endDate: '' });

  const { fetchDepartments, departments, loading, departmentError } = useDepartmentStore();
  const { fetching, performanceMetrics, fetchPerformanceMetrics } = usePerformanceStore();

  useEffect(() => {
    fetchPerformanceMetrics()
    fetchDepartments();
  }, [fetchPerformanceMetrics, fetchDepartments]);

  const cardData = [
    {
      title: 'OKR Completion Rate',
      isTitleBold: true,
      number: performanceMetrics?.okrCompletionRate ?? 0,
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
      date: '28th June, 2026'
    },
  ];

  const deptData = useMemo(
    () =>
      departments.map((dept) => ({
        id: dept._id,
        icon: "/icons/stacks.svg",
        title: dept.name,
        isTitleBold: true,
        subText:
          dept.description
            ?.split(" ")
            .slice(0, 3)
            .join(" ") + "...",
      })),
    [departments]
  );

  return (
    <>
      <Flex justify='space-between' py={6}>
        <PageTitle title='Performance Management' />
        <DateRangePicker value={dateRange} onChange={setDateRange} />
      </Flex>

      <MetricCard cardData={cardData} loading={fetching} defaultWidth='389px' />

      <Flex justify='space-between' mt={10} mb={6}>
        <PageTitle title='Departments' fontSize='20px' />
        <HStack>
          <SearchInput />
          <Modal
            triggerContent="Add Department"
            triggerIcon={<FaPlus />}
            modalContent={<AddDepartment onClose={() => { }} />}
          />
        </HStack>
      </Flex>

      <Divider />

      {loading ? (
        <SectionLoader section='Departments' />
      ) : departmentError ? (
        <Error />
      ) : (
        <Flex gap={3} wrap='wrap'>
          {deptData.map((dept) => (
            <div
              key={dept.id}
              className="cursor-pointer"
              onClick={() => navigate(`department/${dept.id}`)}
            >
              <MetricCard cardData={[dept]} defaultWidth="286px" />
            </div>
          ))}
        </Flex>
      )}
    </>
  );
};

export default PerformanceManagement;