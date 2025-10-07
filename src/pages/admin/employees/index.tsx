import { Flex, HStack } from "@chakra-ui/react";
import { PageTitle } from "@/components/common/page-title";
import { Button } from "@/components/ui/button";
import { FaPlus } from "react-icons/fa6";
import MetricCard from "@/components/common/cards/metric-card";
import EmployeesTable from "./table";

const Employees = () => {
  return (
    <>
      <Flex justify="space-between" align="center" py={4}>
        <PageTitle title="Employees Database" />
        <HStack>
          <Button variant="outline" icon={<FaPlus />}>
            Create New Department
          </Button>
          <Button icon={<FaPlus />}>
            Onboard Employee
          </Button>
        </HStack>

      </Flex>
      <MetricCard cardData={cardData}/>
      <EmployeesTable />
    </>
  )
};

const users = [
  "/images/admin.png",
  "/images/anthony.png",
  "/images/boss.png",
  "/images/debira.png",
  "/images/jerry.png",
  "/images/micheal.png",
  "/images/moshoud.png",
  "/images/saturday.png",
  "/images/taiwo.png",
  "/images/temara.png",
  "/images/teni.png",
];

const cardData = [
  {
    icon: "/icons/employees.svg",
    title: "All Employees",
    number: "2,420",
    menu: true
  },
  {
    icon: "/icons/monitor.svg",
    title: "Gender Ratio (Male to Female)",
    number: "3:1",
    users,
  },
  {
    icon: "/icons/employees.svg",
    title: "Employee of the month",
    number: 12,
    menu: true
  },
];

export default Employees;