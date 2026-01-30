import { PageTitle } from '@/components/ui/page-title';
import { useColumns } from '@/components/hiring-requests/columns';
import { Button } from '@/components/ui/button';
import { DataTable } from '@/components/ui/data-table';
import { SearchInput } from '@/components/ui/search-input';
import { data } from '@/utils/data';
import { Applicant } from '@/utils/model';
import { Flex, HStack } from '@chakra-ui/react';
import { FaPlus } from 'react-icons/fa6';
import { useNavigate } from 'react-router';

const CaseStudy = () => {
  const columns = useColumns();
  const navigate = useNavigate();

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



    </>
  );
};

export default CaseStudy;
