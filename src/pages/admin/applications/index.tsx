import { Tabs } from "@chakra-ui/react";

const Applications = () => {
  return (
    <>
      <Tabs.Root>
        <Tabs.List className="gap-x-2 pt-2 border border-bottom-[#CED3DD]" bg="white">
          <Tabs.Trigger value="dashboard">Dashboard</Tabs.Trigger>
          <Tabs.Trigger value="applications">Job Applications</Tabs.Trigger>
          <Tabs.Trigger value="interviews">Interviews</Tabs.Trigger>
          <Tabs.Trigger value="case-study">Case Study</Tabs.Trigger>
          <Tabs.Trigger value="settings">Settings</Tabs.Trigger>
          <Tabs.Trigger value="assessments">Assessments</Tabs.Trigger>
          <Tabs.Trigger value="documents">Documents</Tabs.Trigger>
        </Tabs.List>
      </Tabs.Root>
      applications
    </>
  );
};

export default Applications;