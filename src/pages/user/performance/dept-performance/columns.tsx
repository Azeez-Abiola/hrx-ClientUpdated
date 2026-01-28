import { Avatar } from '@/components/ui/avatar';
import { ProgressBar, ProgressRoot, ProgressValueText } from '@/components/ui/progress';
import { EmployeePerformace } from '@/utils/model';
import { HStack, Stack } from '@chakra-ui/react';
import { ColumnDef } from '@tanstack/react-table';
import { FaEllipsisVertical } from 'react-icons/fa6';
import { useNavigate } from 'react-router-dom';

export const useColumns = (): ColumnDef<EmployeePerformace, unknown>[] => {
    const navigate = useNavigate();
    return [
        {
            accessorKey: 'employee',
            header: 'Employee',
            cell: ({ row }) => {
                const u = row.original.employee;
                const initials = `${u.name}`.toUpperCase();
                return (
                    <HStack>
                        <Avatar src={u.image} name={initials} rounded='full' />
                        <Stack>
                            <span className='font-semibold text-[#475467] capitalize'>{u.name}</span>
                            <span className='text-[#475467]'>{u.role}</span>
                        </Stack>
                    </HStack>
                );
            },
        },
        {
            accessorKey: 'objectives',
            header: 'Objectives',
            cell: ({ row }) => row.getValue('objectives'),
        },
        {
            accessorKey: 'opened',
            header: 'Opened',
            cell: ({ row }) => row.getValue('opened'),
        },
        {
            accessorKey: 'closed',
            header: 'Closed',
            cell: ({ row }) => row.getValue('closed'),
        },
        {
            accessorKey: 'slaBreach',
            header: 'SLA Breach',
            cell: ({ row }) => row.getValue('slaBreach'),
        },
        {
            accessorKey: 'progressRate',
            header: 'Progress Rate',
            cell: ({ row }) => (
                <ProgressRoot variant={'outline'} value={row.getValue('progressRate')}>
                    <ProgressBar />
                    <ProgressValueText>{row.getValue('progressRate')}%</ProgressValueText>
                </ProgressRoot>
            ),
        },
        {
            accessorKey: 'action',
            header: '',
            cell: ({ row }) => {
                const u = row.original
                return (
                    <FaEllipsisVertical onClick={(e) => {
                        e.stopPropagation();
                        navigate(`${u.employee.name}`, { state: { user: u } });
                    }} />
                );
            },
        }
    ];
};
