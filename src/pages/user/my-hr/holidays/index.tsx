import { DataTable } from "@/components/ui/data-table";
import { PageTitle } from "@/components/ui/page-title";
import { holidays } from "@/utils/data";
import { useColumns } from "./columns";
import { Flex } from "@chakra-ui/react";
import { DatePicker } from "@/components/ui/date-picker";

export default function Holidays() {
    const columns = useColumns()
    return (
        <>
            <PageTitle title="Holidays" subText="View all team members across the organization" />
            <Flex>
                <DataTable columns={columns} data={holidays} />
                <DatePicker my="40px" />
            </Flex>
        </>
    )
}