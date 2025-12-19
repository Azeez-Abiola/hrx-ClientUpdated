import { ColumnDef } from "@tanstack/react-table"
import { LuArrowRight } from "react-icons/lu"

export const usePolicyColumns = (): ColumnDef<{ id: number, policy: string, checklist: number }, unknown>[] => {
    return [
        {
            accessorKey: 'id',
            header: 'S/N',
            cell: ({ row }) => row.index + 1
        },
        {
            accessorKey: 'policy',
            header: 'Policies',
            cell: ({ row }) => row.getValue('policy'),
        },
        {
            accessorKey: 'checklist',
            header: 'Checklist',
            cell: ({ row }) => row.getValue('checklist'),
        },
        {
            accessorKey: 'id',
            header: '',
            cell: () => (
                <>
                    <LuArrowRight
                        cursor="pointer"
                        size="15px"
                    />
                </>
            ),
        },

    ]
}