import { Checkbox, Stack, HStack } from '@chakra-ui/react';
import type { User } from '@/utils/model';
import type { ColumnDef } from '@tanstack/react-table';
import { LuArrowRight } from 'react-icons/lu';
import { useNavigate } from 'react-router';
import { StatusBadge } from '@/components/ui/status-badge';
import { formatDate } from '@/utils/lib';
import { Avatar } from '@/components/ui/avatar';

export const useColumns = (): ColumnDef<User, unknown>[] => {
  const navigate = useNavigate();
  const isPerformanceModule = window.location.pathname.includes('performance');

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
        const initials = `${u.firstName || ''} ${u.lastName || ''}`.toUpperCase();
        return (
          <HStack>
            <Avatar src={u.profilePhotoUrl} name={initials} rounded='full' />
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
    ...(isPerformanceModule
      ? []
      : [
        {
          accessorKey: 'department.name',
          header: 'Department',
        }
      ]
    ),
    {
      accessorKey: 'role',
      header: 'Role',
      cell: ({ row }) => {
        const user = row.original;
        return <span className='text-[#475467] text-sm capitalize'>{user.role}</span>;
      }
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