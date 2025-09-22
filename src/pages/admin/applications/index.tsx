import { useState } from "react";
import { Tabs } from "@chakra-ui/react";
import { PageTitle } from "@/components/common/page-title";
import { GradientTab } from "@/components/common/gradient-tab";
import { AnimatedTabContent } from "@/components/common/animated-tab-content";
import Dashboard from "./dashboard";
import JobApplications from "./job-applications";
import NewApplications from "./new-applications";
import JobOpening from "./job-opening";

const Applications = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  return (
    <Tabs.Root
      value={activeTab}
      onValueChange={(activeTab) => setActiveTab(activeTab.value)}
      lazyMount
      unmountOnExit
      variant="line"
    >
      <Tabs.List className="!flex !justify-center !p-4" bg="white" w="100vw">
        <GradientTab variant='primary' value="dashboard" activeTab={activeTab}>
          Dashboard
        </GradientTab>
        <GradientTab variant='primary' value="applications" activeTab={activeTab}>
          Job Applications
        </GradientTab>
        <GradientTab variant='primary' value="interviews" activeTab={activeTab}>
          Interviews
        </GradientTab>
        <GradientTab variant='primary' value="case-study" activeTab={activeTab}>
          Case Study
        </GradientTab>
        <GradientTab variant='primary' value="settings" activeTab={activeTab}>
          Settings
        </GradientTab>
        <GradientTab variant='primary' value="assessments" activeTab={activeTab}>
          Assessments
        </GradientTab>
        <GradientTab variant='primary' value="documents" activeTab={activeTab}>
          Documents
        </GradientTab>
      </Tabs.List>

      <AnimatedTabContent value="dashboard">
        <Dashboard />
      </AnimatedTabContent>

      <AnimatedTabContent value="applications">
        {// <JobApplications />
          //<NewApplications />
        }<JobOpening />
      </AnimatedTabContent>

      <AnimatedTabContent value="interviews">
        <PageTitle title="Interviews" />
      </AnimatedTabContent>
      <AnimatedTabContent value="case-study">
        <PageTitle title="Case Studies" />
      </AnimatedTabContent>
      <AnimatedTabContent value="settings">
        <PageTitle title="Settings" />
      </AnimatedTabContent>
      <AnimatedTabContent value="assessments">
        <PageTitle title="Assessments" />
      </AnimatedTabContent>
      <AnimatedTabContent value="documents">
        <PageTitle title="Documents" />
      </AnimatedTabContent>
    </Tabs.Root>
  );
};

export default Applications;