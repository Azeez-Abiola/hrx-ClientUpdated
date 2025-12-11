import { useEffect, useState } from 'react';
import { Box, Flex, HStack } from '@chakra-ui/react';
import { PageTitle } from '@/components/ui/page-title';
import { SearchInput } from '@/components/ui/search-input';
import { DownloadCsvButton, FilterButton } from '@/components/ui/button';
import { DataTable, PaginationMeta } from '@/components/ui/data-table';
import { User } from '@/utils/model';
import { useColumns } from './columns';
import useUserStore from '@/store/users';
import { Error } from '@/components/ui/error';

const EmployeesTable = () => {
  const isPerformanceModule = window.location.pathname.includes('performance');
  const columns = useColumns();
  const { users, loading, fetchAllUsers, usersError } = useUserStore();
  const [page, setPage] = useState(1);
  const limit = 10;

  useEffect(() => {
    fetchAllUsers({ page, limit });
  }, [page, limit, fetchAllUsers]);

  const server = users as unknown as import("@/utils/model").UsersListResponse | [];
  const list = Array.isArray(server) ? [] : server.results ?? [];
  const total = Array.isArray(server) ? 0 : server.total ?? 0;
  const pageCount = Array.isArray(server) ? 1 : server.pageCount ?? 1

  const pagination: PaginationMeta = {
    total,
    currentPage: page,
    totalPages: pageCount,
    pageSize: limit,
  };

  if (usersError) return <Error />;

  return (
    <Box>
      {!isPerformanceModule && (
        <Flex justify='space-between' className='mt-10'>
          <PageTitle title='Employee Data' fontSize='20px' />
          <HStack gap={3} align='center'>
            <SearchInput />
            <DownloadCsvButton onClick={() => { }} />
            <FilterButton onClick={() => { }} />
          </HStack>
        </Flex>
      )}

      <DataTable<User, unknown>
        columns={columns}
        data={list}
        loading={loading}
        pagination={pagination}
        onPage={(p) => setPage(p)}
        tableName="users"
      />
    </Box>
  );
};

export default EmployeesTable;