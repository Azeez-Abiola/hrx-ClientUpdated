import MetricCard from "@/components/common/cards/metric-card";
import { PageTitle } from "@/components/ui/page-title";

const Exits = () => {
  return (
    <>
      <PageTitle title="Exit Management System" />
      <MetricCard cardData={cardData} />
    </>
  );
};

export default Exits;

const cardData = [
  {
    icon: "/icons/exit.svg",
    title: "Exit Survey",
    number: "3",
  },
  {
    icon: "/icons/exit.svg",
    title: "Exit Survey",
    number: "3",
  },
  {
    icon: "/icons/exit.svg",
    title: "Exit Survey",
    number: "3",
  }

]