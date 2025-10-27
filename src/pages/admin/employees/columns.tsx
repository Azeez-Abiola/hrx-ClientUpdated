import { Checkbox, Stack, HStack } from '@chakra-ui/react';
import type { User } from '@/utils/model';
import type { ColumnDef } from '@tanstack/react-table';
import { LuArrowRight } from 'react-icons/lu';
import { useNavigate } from 'react-router';
import { UseAvatar } from '@/components/ui/avatar';
import { StatusBadge } from '@/components/ui/status-badge';
import { formatDate } from '@/utils/lib';

export const useColumns = (): ColumnDef<User, unknown>[] => {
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
      header: 'Employee Name',
      cell: ({ row }) => {
        const u = row.original;
        const initials = `${u.firstName?.[0] || ''} ${u.lastName?.[0] || ''}`.toUpperCase();
        return (
          <HStack>
            <UseAvatar src='/images/anthony.png' alt='employee image' initials={initials} />
            <Stack>
              <span className='font-semibold text-[#475467] capitalize'>{u.firstName} {u.lastName}</span>
              <span className='text-[#475467]'>{u.employeeId}</span>
            </Stack>
          </HStack>
        );
      }
    },
    {
      accessorKey: 'email',
      header: 'Email address',
    },
    {
      accessorKey: 'phone',
      header: 'Phone number',
    },
    {
      accessorKey: 'department',
      header: 'Department',
    },
    {
      accessorKey: 'role',
      header: 'Role',
    },
    {
      accessorKey: 'createdAt',
      header: 'Joined on',
      cell: ({ row }) => {
        const user = row.original;
        return <span className='text-[#475467] text-sm'>{formatDate(user.createdAt)}</span>;
      }
    },
    {
      accessorKey: 'userStatus',
      header: 'Status',
      cell: ({ row }) => {
        const user = row.original;
        const status: 'active' | 'inactive' | 'onLeave' =
          user.isActive ? 'active' : (user.userStatus === 'on_leave' ? 'onLeave' : 'inactive');
        const label =
          status === "onLeave" ? "On Leave" : status === "active" ? "Active" : "Inactive";

        return <StatusBadge status={status} label={label} />;
      },
    },
    {
      accessorKey: 'arrow',
      header: '',
      cell: ({ row }) => {
        const u = row.original
        return (
          <LuArrowRight
            cursor={'pointer'}
            size={'15px'}
            onClick={(e) => {
              e.stopPropagation();
              navigate(`${u._id}`, { state: { user: u } });
            }} />
        );
      },
    },
  ];
};