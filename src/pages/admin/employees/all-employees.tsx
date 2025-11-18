import { useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Flex, HStack } from '@chakra-ui/react';
import { PageTitle } from '@/components/common/page-title';
import { Button } from '@/components/ui/button';
import { FaPlus } from 'react-icons/fa6';
import MetricCard from '@/components/common/cards/metric-card';
import EmployeesTable from './table';
import useUserStore from '@/store/users';

const EmployeesDB = () => {
  const navigate = useNavigate();
  const { usersMetrics, loading, fetchUsersMetrics } = useUserStore();

  useEffect(() => {
    fetchUsersMetrics();
  }, [fetchUsersMetrics]);

  const cardData = useMemo(() => ([
    {
      icon: '/icons/employees.svg',
      title: 'All Employees',
      number: usersMetrics?.userCount ?? 0,
      menu: true,
    },
    {
      icon: '/icons/monitor.svg',
      title: 'Gender Ratio (Male to Female)',
      number: usersMetrics?.genderRatio?.ratio ?? '0:0',
      users,
    },
  ]), [usersMetrics]);

  return (
    <>
      <Flex justify='space-between' align='center' py={4}>
        <PageTitle title='Employees Database' />
        <HStack>
          <Button variant='outline' icon={<FaPlus />}>
            Create New Department
          </Button>
          <Button icon={<FaPlus />} onClick={() => navigate('/admin/employees/onboard')}>Onboard Employee</Button>
        </HStack>
      </Flex>
      <MetricCard cardData={cardData} loading={loading} defaultWidth='389px' />
      <EmployeesTable />
    </>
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

export default EmployeesDB;