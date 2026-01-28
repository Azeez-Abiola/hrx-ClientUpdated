import { KeyResults } from '@/utils/model';
import { Flex, HStack, Text } from '@chakra-ui/react';
import type { ColumnDef } from '@tanstack/react-table';
import { BsChevronDown } from 'react-icons/bs';
import { FaEllipsisVertical } from 'react-icons/fa6';
import { useLocation } from 'react-router-dom';

export const useColumns = (): ColumnDef<KeyResults, any>[] => {
  const { pathname } = useLocation()
  const isNew = pathname.includes('okr/new')
  const statuses = [
    { status: 'not-started', border: '#EAECF0', bg: '#F9FAFB', color: '#344054' },
    { status: 'done', color: '#067647', bg: '#ECFDF3', border: '#ABEFC6' },
    { status: 'on-going', bg: '#FFFAEB', color: '#B54708', border: '#FEDF89' },
  ];
  return [
    {
      accessorKey: 'id',
      header: 'S/N',
      cell: ({ row }) => row.index + 1,
    }, {
      accessorKey: 'keyResults',
      header: 'Key Results',
      cell: ({ row }) => row.getValue('keyResults'),
    },
    {
      accessorKey: 'description',
      header: 'Description',
      cell: ({ row }) => <Text w={'589px'} lineClamp={2}>{row.getValue('description')}</Text>,
    },
    {
      accessorKey: 'weight',
      header: 'Total Weight',
      cell: ({ row }) => <Text textAlign={'center'}>{row.getValue('weight')}%</Text>,
    },
    isNew ? {
      accessorKey: 'action',
      header: '',
      cell: () => <FaEllipsisVertical />
    } :
      {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ row }) => {
          const status = statuses.find((status) => status.status === row.getValue('status'))
          return (
            <HStack>
              <Flex
                alignItems={'center'}
                fontSize={'14px'}
                fontWeight={'semibold'}
                bg={status?.bg}
                border={`1px solid ${status?.border}`}
                p={1}
                px={4}
                pl={2}
                rounded={'3xl'}
                w={'100px'}
                justify={'center'}
              >
                <Text ml={'5px'} className=" capitalize" color={status?.color} children={row.getValue('status')} />
              </Flex>
              <BsChevronDown />
            </HStack>)
        }
      },
  ]
}