import { useState } from "react";
import { Flex } from "@chakra-ui/react";
import { PageTitle } from "@/components/common/page-title";
import HiringRequestsTable from "@/components/hiring-requests/table";
import DateRangePicker from "@/components/ui/date-range-picker";

const Dashboard = () => {
  const [dateRange, setDateRange] = useState({ startDate: '', endDate: '' });

  return (
    <>
      <Flex justify="space-between" mb={4}>
        <PageTitle title="Dashboard" />
        <DateRangePicker value={dateRange} onChange={setDateRange} />
      </Flex>

      <HiringRequestsTable />
    </>
  )
};

export default Dashboard;