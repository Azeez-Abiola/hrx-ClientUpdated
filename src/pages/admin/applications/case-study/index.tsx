import { PageTitle } from '@/components/common/page-title';
import { useColumns } from '@/components/hiring-requests/columns';
import { Button } from '@/components/ui/button';
import { DataTable } from '@/components/ui/data-table';
import { SideDrawer } from '@/components/ui/drawer';
import { SearchInput } from '@/components/ui/search-input';
import { data } from '@/utils/data';
import { Applicant } from '@/utils/model';
import { Flex, HStack } from '@chakra-ui/react';
import { FaPlus } from 'react-icons/fa6';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { CaseStudyDrawer } from './drawer-form';

const CaseStudy = () => {
  const [openDrawer, setOpenDrawer] = useState<number | null>(null);
  const handleOpenDrawer = (index: number) => setOpenDrawer(index)
  const columns = useColumns(handleOpenDrawer);
  const navigate = useNavigate();

  const handleCloseDrawer = () => {
    setOpenDrawer(null)
  }
  return (
    <>
      <Flex justifyContent={'space-between'}>
        <PageTitle title='Case Study' />
        <HStack>
          <SearchInput />
          <Button variant='outline'>Filter by department</Button>
          <Button variant='primary' onClick={() => navigate('/admin/applications/case-study/new')} icon={<FaPlus />}>
            Add Case Study
          </Button>

        </HStack>
      </Flex>
      <DataTable<Applicant, unknown>
        columns={columns}
        data={data.filter(
          (item): item is Applicant => (item as Applicant).recruiter !== undefined,
        )}
      />
      <SideDrawer component={<CaseStudyDrawer />} isOpen={openDrawer !== null} onClose={handleCloseDrawer} />


    </>
  );
};

export default CaseStudy;
