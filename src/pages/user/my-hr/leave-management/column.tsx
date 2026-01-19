
import { Avatar } from "@/components/ui/avatar";
import { LeaveHistories } from "@/utils/model";
import { HStack, Stack } from "@chakra-ui/react";
import { ColumnDef } from "@tanstack/react-table"

export const useColumns = (): ColumnDef<LeaveHistories, unknown>[] => {
    return [
        {
            accessorKey: 'leaveType',
            header: 'Leave Type',
            cell: ({ row }) => row.getValue('leaveType'),
        },
        {
            accessorKey: 'reliefOfficer',
            header: 'Relief Officer',
            cell: ({ row }) => {
                const u = row.original.reliefOfficer;
                const initials = `${u.name}`.toUpperCase();
                return (
                    <HStack>
                        <Avatar src={u.image} name={initials} rounded='full' />
                        <Stack>
                            <span className='font-semibold text-[#475467] capitalize'>{u.name}</span>
                            <span className='text-[#475467]'>ID- 0345</span>
                        </Stack>
                    </HStack>
                );
            },
        },
        {
            accessorKey: 'daysOff',
            header: 'Duration',
            cell: ({ row }) => (row.getValue('daysOff') + '\t Days'),
        },
        {
            accessorKey: 'startDate',
            header: 'Start Date',
            cell: ({ row }) => row.getValue('startDate'),
        },
        {
            accessorKey: 'endDate',
            header: 'End Date',
            cell: ({ row }) => row.getValue('endDate'),
        }
    ]
}