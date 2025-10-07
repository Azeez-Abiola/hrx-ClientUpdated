import { useState } from "react";
import { Tabs } from "@chakra-ui/react";
import { PageBreadcrumb } from "@/components/ui/page-breadcrumb";

const EmployeeDetails = () => {
  const [activeTab, setActiveTab] = useState("job-details");

  return (
    <>
      <PageBreadcrumb
        my={4}
        items={[
          { label: "Employees Database", to: "/admin/employees" },
          { label: "Tamara Bode", isCurrent: true },
        ]}
      />

      <Tabs.Root
        value={activeTab}
        onValueChange={(activeTab) => setActiveTab(activeTab.value)}
        lazyMount
        unmountOnExit
        variant="line"
      ></Tabs.Root>
    </>
  );
}

export default EmployeeDetails