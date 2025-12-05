import { PageTitle } from '@/components/common/page-title';
import { Button } from '@/components/ui/button';
import { DataTable } from '@/components/ui/data-table';
import { SearchInput } from '@/components/ui/search-input';
import { Flex, HStack } from '@chakra-ui/react';
import { useColumns } from './columns';
import { data } from '@/utils/data';
import { Applicant } from '@/utils/model';
import { SideDrawer } from '@/components/ui/drawer';
import { DrawerItem } from './drawer-item';
import { useState } from 'react';
import { FaPlus } from 'react-icons/fa6';
import { useNavigate } from 'react-router-dom';

const Assessments = () => {
  const [openDrawer, setOpenDrawer] = useState<number | null>(null);
  const handleOpenDrawer = (index: number) => {
    setOpenDrawer(index)
  }

  const handleCloseDrawer = () => {
    setOpenDrawer(null)
  }

  const navigate = useNavigate();

  const statuses = [
    { status: 'Withheld', color: 'red.500' },
    { status: 'Selected', color: 'green.500' },
    { status: 'Invited', color: 'yellow.500' },
  ];
  const columns = useColumns(handleOpenDrawer)
  return (
    <>
      <Flex justify='space-between'>
        <PageTitle title='Assessments' subText='View all the assessments taken by every applicant below' />
        <HStack>
          <SearchInput />
          <Button icon={<FaPlus />} onClick={() => navigate('/admin/applications/assessments/new')} variant='primary'>Start Assessment</Button>
        </HStack>
      </Flex>
      <DataTable columns={columns} data={null} showStages stages={[
        {
          title: 'First Stage',
          data: data.filter(
            (item): item is Applicant => (item as Applicant).recruiter !== undefined,
          ).filter((item) => item.status === statuses[1].status)
        }, {
          title: 'Second Stage',
          data: data.filter(
            (item): item is Applicant => (item as Applicant).recruiter !== undefined,
          ).filter((item) => item.status === statuses[2].status)
        },
        {
          title: 'Third Stage',
          data: data.filter(
            (item): item is Applicant => (item as Applicant).recruiter !== undefined,
          ).filter((item) => item.status === statuses[0].status)
        }
      ]} />
      <SideDrawer component={<DrawerItem />} isOpen={openDrawer !== null} onClose={handleCloseDrawer} />
    </>
  );
};

export default Assessments;
