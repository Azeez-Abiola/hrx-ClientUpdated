import { Button } from "@/components/ui/button";
import { LeaveType } from "@/utils/model";
import { Text } from "@chakra-ui/react";
import { ColumnDef } from "@tanstack/react-table";
import { useNavigate } from "react-router-dom";

export const useColumns = (): ColumnDef<LeaveType, unknown>[] => {
    const navigate = useNavigate();
    return [
        {
            accessorKey: 'id',
            header: 'No',
            cell: ({ row }) => row.index + 1
        },
        {
            accessorKey: 'label',
            header: 'Name',
            cell: ({ row }) => row.getValue('label'),
        },
        {
            accessorKey: 'description',
            header: 'Description',
            cell: ({ row }) => <Text
                maxW={'263px'}
                overflow='hidden'
                textOverflow='ellipsis'
                whiteSpace='nowrap'
                color={'dark.700'}
            >
                {row.getValue('description')}
            </Text>,
        },
        {
            accessorKey: 'accrual',
            header: () =>
                <Text
                    color={'dark.700'}
                    textAlign={'center'}
                > Accrual </Text>,
            cell: ({ row }) =>
                <Text
                    color={'dark.700'}
                    textAlign={'center'}
                > {row.getValue('accrual')} </Text>,
        },
        {
            accessorKey: 'splitable',
            header: () =>
                <Text
                    color={'dark.700'}
                    textAlign={'center'}
                > Splitable </Text>,
            cell: ({ row }) =>
                <Text
                    color={'dark.700'}
                    textAlign={'center'}
                > {row.getValue('splitable')}
                </Text>,
        },
        {
            accessorKey: 'visibleToEmployees',
            header: () =>
                <Text
                    color={'dark.700'}
                    textAlign={'center'}
                > Visible To Employees </Text>,
            cell: ({ row }) =>
                <Text
                    color={'dark.700'}
                    textAlign={'center'}
                > {row.getValue('visibleToEmployees')}
                </Text>,
        },
        {
            accessorKey: 'hasAnyAllowance',
            header: () =>
                <Text
                    color={'dark.700'}
                    textAlign={'center'}
                > Has Any Allowance </Text>,
            cell: ({ row }) =>
                <Text
                    color={'dark.700'}
                    textAlign={'center'}
                > {row.getValue('hasAnyAllowance')}
                </Text>,
        },
        {
            accessorKey: 'actions',
            header: 'Actions',
            cell: ({ row }) => {
                const u = row.original
                return (
                    <Button variant="ghost" onClick={(e) => {
                        e.stopPropagation();
                        navigate(`${u.id}`, { state: { user: u } });
                    }} children="Edit Actions" />
                )
            },
        }
    ];
}