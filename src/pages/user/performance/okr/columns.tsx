import { KeyResults } from '@/utils/model';
import { Text } from '@chakra-ui/react';
import type { ColumnDef } from '@tanstack/react-table';
import { FaEllipsisVertical } from 'react-icons/fa6';

export const useColumns = (): ColumnDef<KeyResults, any>[] => {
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
    {
      accessorKey: 'action',
      header: '',
      cell: () => <FaEllipsisVertical />
    },
  ]
}