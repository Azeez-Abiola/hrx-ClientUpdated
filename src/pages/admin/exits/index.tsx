import { ExitCollapsibleCards } from "@/components/common/cards/exit-collapsible-cards";
import MetricCard, { CardProps } from "@/components/common/cards/metric-card";
import { PageTitle } from "@/components/ui/page-title";
import { Box } from "@chakra-ui/react";

const Exits = () => {
  return <>
    <PageTitle title="Exit Management System" mb={4} />
    <MetricCard cardData={cardData} />

    <Box bg='white' border='1px solid #EAECF0' my={8} rounded='16px' px={6} py={4}>
      <ExitCollapsibleCards />
    </Box>
  </>;
};

export default Exits;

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
    menu: true
  },
  {
    icon: "/icons/file.svg",
    title: "Exit Policy & Documents",
    number: "12",
    unitLabel: "Policies & Docs",
    menu: true,
    link: true,
    linkText: "View All",
    linkUrl: "/admin/leave/leave-policies",
  }

]