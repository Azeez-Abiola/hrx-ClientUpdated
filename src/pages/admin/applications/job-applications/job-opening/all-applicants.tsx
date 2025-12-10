import { PageTitle } from '@/components/common/page-title';
import { Button } from '@/components/ui/button';
import { DataTable } from '@/components/ui/data-table';
import { SearchInput } from '@/components/ui/search-input';
import { Box, Flex, HStack, Text } from '@chakra-ui/react';
import { LuListFilter } from 'react-icons/lu';
import { data } from '@/utils/data';
import { useColumns } from './columns';

const statuses = [
  { status: 'Withheld', color: 'red.500' },
  { status: 'Selected', color: 'green.500' },
  { status: 'Invited', color: 'yellow.500' },
];

const AllApplicantsTable = ({ selectedStatus }: { selectedStatus: string }) => {
  const columns = useColumns();

  if (selectedStatus === 'all')
    return (
      <>
        <Flex justify='space-between'>
          <Box>
            <PageTitle title='Applicants' fontSize={'18px'} />
            <Text color='#475467' fontSize={'14px'}>
              List of everyone who applied for this role
            </Text>
          </Box>
          <HStack>
            <SearchInput />
            <Button variant='ghost' children='Filter' icon={<LuListFilter />} />
          </HStack>
        </Flex>
        <DataTable data={data} showStages={false} columns={columns as any} />
      </>
    );
  else if (selectedStatus === statuses[1].status)
    return (
      <DataTable
        showStages={false}
        data={data.filter((item) => 'status' in item && item.status === statuses[1].status)}
        columns={columns as any}
      />
    );
  else if (selectedStatus === statuses[2].status)
    return (
      <DataTable
        data={data.filter((item) => 'status' in item && item.status === statuses[2].status)}
        columns={columns as any}
      />
    );
};

export default AllApplicantsTable;
