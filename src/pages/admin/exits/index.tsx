import { ExitCardProps, ExitCollapsibleCards } from "@/components/common/cards/exit-collapsible-cards";
import MetricCard, { CardProps } from "@/components/common/cards/metric-card";
import { PageTitle } from "@/components/ui/page-title";
import { data } from "@/utils/data";
import { Box } from "@chakra-ui/react";

const Exits = () => {
  return <>
    <PageTitle title="Exit Management System" mb={4} />
    <MetricCard cardData={cardData} />

    <Box >
      <ExitCollapsibleCards tabs={EmployeeData} />
    </Box>
  </>;
};

export default Exits;

const EmployeeData: ExitCardProps[] = [
  {
    employee: data[0],
    progress: 80,
  },
  {
    employee: data[1],
    progress: 60,
  },
  {
    employee: data[2],
    progress: 100
  }
]


const cardData: CardProps[] = [
  {
    icon: "/icons/exit.svg",
    title: "Ongoing Exits",
    number: "10",
    unitLabel: "Persons",
    trend: true,
    trendChange: "100%",
    trendText: "vs last month",
    menu: true
  },
  {
    icon: "/icons/clock.svg",
    title: "Exit History",
    number: "4",
    unitLabel: "Persons",
    trend: true,
    trendChange: "20%",
    trendText: "vs last year",
    menu: true,
    linkUrl: '/admin/exits/exit-history'
  },
  {
    icon: "/icons/file.svg",
    title: "Exit Policy & Documents",
    number: "12",
    unitLabel: "Policies & Docs",
    menu: true,
    link: true,
    linkText: "View All",
    linkUrl: "/admin/exits/policies-and-documents",
  }

]