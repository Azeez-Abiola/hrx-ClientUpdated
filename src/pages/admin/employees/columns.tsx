import { Image, Text, Checkbox, Center, Box, Flex, Badge } from '@chakra-ui/react';
import type { Employee } from '@/utils/model';
import { RxDotFilled } from 'react-icons/rx';
import type { ColumnDef } from '@tanstack/react-table';
import { LuArrowRight } from 'react-icons/lu';
import { useNavigate } from 'react-router';

export const useColumns = (): ColumnDef<Employee, unknown>[] => {
  const navigate = useNavigate();
  return [
    {
      accessorKey: 'Select',
      header: () => (
        <Checkbox.Root>
          <Checkbox.HiddenInput />
          <Checkbox.Control />
        </Checkbox.Root>
      ),
      cell: () => (
        <Checkbox.Root>
          <Checkbox.HiddenInput />
          <Checkbox.Control />
        </Checkbox.Root>
      ),
    },
    {
      accessorKey: 'name',
      header: 'Employee Name',
      cell: ({ row }) => {
        const employee = row.original;
        return (
          <Flex>
            <Center mr={2}>
              <Image boxSize='40px' src={employee.image} />
            </Center>
            <Box>
              <Text color={'#101828'} fontWeight='medium'>
                {employee.name}
              </Text>
              <Text fontSize='sm' color='gray.500'>
                ID- 0345
              </Text>
            </Box>
          </Flex>
        );
      },
    },
    {
      accessorKey: 'email',
      header: 'Email address',
      cell: (row: any) => row.getValue('email'),
    },
    {
      accessorKey: 'phoneNumber',
      header: 'Phone number',
      cell: (row: any) => row.getValue('phoneNumber'),
    },
    {
      accessorKey: 'department',
      header: 'Department/Role',
      cell: (row: any) => row.getValue('department'),
    },
    {
      accessorKey: 'position',
      header: 'Role',
      cell: (row: any) => (
        <Text
          maxW={'163px'}
          overflow='hidden'
          textOverflow='ellipsis'
          whiteSpace='nowrap'
          color={'dark.700'}
        >
          {row.getValue('position')}
        </Text>
      ),
    },
    {
      accessorKey: 'joined',
      header: 'Joined on',
      cell: (row: any) => row.getValue('joined'),
    },
    {
      accessorKey: 'workStatus',
      header: 'Status',
      cell: (row: any) => (
        <Badge size='lg' rounded='16px' color='#067647' bg='#ECFDF3' border='1px solid #ABEFC6'>
          <RxDotFilled color='#067647' />
          {row.getValue('workStatus')}
        </Badge>
      ),
    },
    {
      accessorKey: 'arrow',
      header: '',
      cell: () => (
        <LuArrowRight cursor={'pointer'} size={'15px'} onClick={() => navigate('kareem/0345')} />
      ),
    },
  ];
};
