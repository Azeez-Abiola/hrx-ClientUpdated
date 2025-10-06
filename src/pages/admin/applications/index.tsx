import { useState } from "react";
import { Tabs } from "@chakra-ui/react";
import { PageTitle } from "@/components/common/page-title";
import { GradientTab } from "@/components/common/gradient-tab";
import { AnimatedTabContent } from "@/components/common/animated-tab-content";
import Dashboard from "./dashboard";
import JobApplications from "./job-applications";
import NewApplications from "./new-applications";
import JobOpening from "./job-opening";
import { Interviews } from "./interviews";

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
        <GradientTab value="dashboard" variant="primary" activeTab={activeTab}>
          Dashboard
        </GradientTab>
        <GradientTab value="applications" variant="primary" activeTab={activeTab}>
          Job Applications
        </GradientTab>
        <GradientTab value="interviews" variant="primary" activeTab={activeTab}>
          Interviews
        </GradientTab>
        <GradientTab value="case-study" variant="primary" activeTab={activeTab}>
          Case Study
        </GradientTab>
        <GradientTab value="settings" variant="primary" activeTab={activeTab}>
          Settings
        </GradientTab>
        <GradientTab value="assessments" variant="primary" activeTab={activeTab}>
          Assessments
        </GradientTab>
        <GradientTab value="documents" variant="primary" activeTab={activeTab}>
          Documents
        </GradientTab>
      </Tabs.List>

      <AnimatedTabContent value="dashboard">
        <Dashboard />
      </AnimatedTabContent>

      <AnimatedTabContent value="applications">
        <JobOpening />
      </AnimatedTabContent>

      <AnimatedTabContent value="interviews">
        <Interviews />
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