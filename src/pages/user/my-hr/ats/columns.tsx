import { Roles } from "@/utils/model";
import { Text } from "@chakra-ui/react";
import { ColumnDef } from "@tanstack/react-table";
import { BsArrowRight } from "react-icons/bs";

export const useColumns = (): ColumnDef<Roles, unknown>[] => {
    return [
        {
            accessorKey: 'position',
            header: 'Position',
            cell: ({ row }) => row.getValue('position'),
        },
        {
            accessorKey: 'description',
            header: 'Description',
            cell: ({ row }) =>
                <Text lineClamp={2} overflow={'hidden'} w={'331px'}>{row.getValue('description')}</Text>
        }
        ,
        {
            accessorKey: 'experienceLevel',
            header: 'Experience Level',
            cell: ({ row }) => row.getValue('experienceLevel'),
        },
        {
            accessorKey: 'vacancies',
            header: 'Vacancies',
            cell: ({ row }) => row.getValue('vacancies'),
        },
        {
            accessorKey: 'budget',
            header: 'Budget',
            cell: ({ row }) => row.getValue('budget'),
        },
        {
            accessorKey: 'duration',
            header: 'Duration',
            cell: ({ row }) => row.getValue('duration'),
        },
        {
            accessorKey: 'action',
            header: ' ',
            cell: () => <Text><BsArrowRight /></Text>,
        }
    ]
}