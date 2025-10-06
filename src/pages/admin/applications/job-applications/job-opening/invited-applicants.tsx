import { DataTable } from "@/components/ui/data-table";
import { data } from '@/utils/data';
import { useColumns } from "./columns";

const statuses = [{ status: 'Withheld', color: 'red.500' }, { status: 'Selected', color: 'green.500' }, { status: 'Invited', color: 'yellow.500' }]


const InvitedApplicantsTable = () => {
    const data2 = data.filter((item) => item.status === statuses[2].status)
    const columns = useColumns()


    return (
        <>
            <DataTable data={data2} columns={columns} />
        </>
    )
}

export default InvitedApplicantsTable