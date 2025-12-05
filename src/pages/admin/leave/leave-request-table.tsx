import { DataTable } from "@/components/ui/data-table"
import { leave } from "@/utils/data"
import { useColumns } from "./column"

export const LeaveRequestTable = () => {
    const columns = useColumns()
    return (
        <DataTable data={leave} columns={columns} />
    )
}