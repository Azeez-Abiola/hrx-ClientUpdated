import { useState } from "react";
import { Center, Tabs } from "@chakra-ui/react";
import { PageTitle } from "@/components/common/page-title";
import { GradientTab } from "@/components/common/gradient-tab";
import { AnimatedTabContent } from "@/components/common/animated-tab-content";

const Applications = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  return (
    <>
      <Tabs.Root
        value={activeTab}
        onValueChange={(activeTab) => setActiveTab(activeTab.value)}
        lazyMount
        unmountOnExit
        variant="line"
      >
        <Center>
          <Tabs.List className="gap-x-2 pt-2" bg="white">
            <GradientTab value="dashboard" activeTab={activeTab}>
              Dashboard
            </GradientTab>
            <GradientTab value="applications" activeTab={activeTab}>
              Job Applications
            </GradientTab>
            <GradientTab value="interviews" activeTab={activeTab}>
              Interviews
            </GradientTab>
            <GradientTab value="case-study" activeTab={activeTab}>
              Case Study
            </GradientTab>
            <GradientTab value="settings" activeTab={activeTab}>
              Settings
            </GradientTab>
            <GradientTab value="assessments" activeTab={activeTab}>
              Assessments
            </GradientTab>
            <GradientTab value="documents" activeTab={activeTab}>
              Documents
            </GradientTab>
          </Tabs.List>
        </Center>

        <AnimatedTabContent value="dashboard">
          <PageTitle title="Dashboard" />
        </AnimatedTabContent>

        <AnimatedTabContent value="applications">
          <PageTitle title="Job Applications" />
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
    </>
  );
};

export default Applications;