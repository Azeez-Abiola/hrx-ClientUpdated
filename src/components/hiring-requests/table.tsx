import { useNavigate } from 'react-router';
import { Box, Flex, HStack } from '@chakra-ui/react';
import { DataTable } from '../ui/data-table';
import { useColumns } from './columns';
import { data } from '@/utils/data';
import { PageTitle } from '../common/page-title';
import { Button, DownloadCsvButton, MoreButton } from '../ui/button';
import { FaPlus } from 'react-icons/fa6';
import { SearchInput } from '../ui/search-input';
import { Applicant } from '@/utils/model';
import { useState } from 'react';
import { Drawers } from '../ui/drawer';

const HiringRequestsTable = () => {
  const [openDrawer, setOpenDrawer] = useState<number | null>(null);
  const handleOpenDrawer = (index: number) => setOpenDrawer(index);
  const columns = useColumns(handleOpenDrawer);
  const navigate = useNavigate();


  return (
    <Box bg='white' border='1px solid #EAECF0' rounded='16px' px={6} py={4}>
      <Flex justify='space-between' mb={4}>
        <Box bg='white' border='1px solid #EAECF0' rounded='16px' px={6} py={4}>
          <Flex justify='space-between' mb={4}>
            <PageTitle
              title='Hiring Requests'
              subText='List of all requested applications sent in.'
              fontSize='20px'
              title='Hiring Requests'
              subText='List of all requested applications sent in.'
              fontSize='20px'
            />

            <HStack gap={3} align='center'>
              <HStack gap={3} align='center'>
                <SearchInput />
                <DownloadCsvButton onClick={() => { }} />
                <Button
                  icon={<FaPlus />}
                  onClick={() => navigate('/admin/applications/new')}
                  iconColor='white'
                >
                  Create Application
                </Button>
                <MoreButton />
              </HStack>
          </Flex>
          <Box bg='white'>
            <DataTable<Applicant, unknown>
              columns={columns}
              data={data.filter(
                (item): item is Applicant => (item as Applicant).recruiter !== undefined,
              )}
            />
            <Box bg='white'>
              <DataTable<Applicant, unknown>
                columns={columns}
                data={data.filter(
                  (item): item is Applicant => (item as Applicant).recruiter !== undefined,
                )}
              />
            </Box>
            {openDrawer !== null && <Drawers />}
          </Box>
          );
};

          export default HiringRequestsTable;

