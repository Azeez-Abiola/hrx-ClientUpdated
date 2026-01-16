import { DataTable } from "@/components/ui/data-table";
import { PageTitle } from "@/components/ui/page-title";
import { holidays } from "@/utils/data";
import { useColumns } from "./columns";

export default function Holidays() {
    const columns = useColumns()
    return (
        <>
            <PageTitle title="Holidays" subText="View all team members across the organization" />
            <DataTable columns={columns} data={holidays} />
        </>
    )
}