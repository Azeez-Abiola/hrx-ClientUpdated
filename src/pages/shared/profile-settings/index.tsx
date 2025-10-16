import { useState } from "react";
import { Flex, Tabs } from "@chakra-ui/react";
import { PageTitle } from "@/components/common/page-title"
import { SearchInput } from "@/components/ui/search-input";
import { AnimatedTabContent } from "@/components/common/animated-tab-content";
import { Profile } from "./profile";
import { Family } from "./family";
import { Security } from "./security";
import { BankAccount } from "./bank-account";
import { Notifications } from "./notifications";

type TabKey = "profile" | "family" | "security" | "bank-account" | "notifications";

type TabItem = {
  label: string;
  value: TabKey;
  content: React.ReactNode;
};

const TAB_ITEMS: TabItem[] = [
  { label: "Profile", value: "profile", content: <Profile /> },
  { label: "Family", value: "family", content: <Family /> },
  { label: "Security", value: "security", content: <Security /> },
  { label: "Bank Account", value: "bank-account", content: <BankAccount /> },
  { label: "Notifications", value: "notifications", content: <Notifications /> },
];

const ProfileSettings = () => {
  const [activeTab, setActiveTab] = useState<TabKey>('profile');
  return (
    <>
      <Flex justify='space-between' py={8}>
        <PageTitle title='Profile Settings' />
        <SearchInput />
      </Flex>

      <Tabs.Root
        value={activeTab}
        onValueChange={(e) => setActiveTab(e.value as TabKey)}
        lazyMount
        unmountOnExit
        variant='plain'
      >
        <Tabs.List className='gap-x-10 w-full p-2 border border-color[#EAECF0] bg-[#F9FAFB] rounded-xl font-semibold text-[#667085]'>
          {TAB_ITEMS.map(({ value, label }) => (
            <Tabs.Trigger key={value} value={value}
              transition='all 0.2s'
              _selected={{
                bg: 'white',
                color: 'black',
                shadow: 'sm',
                p: 3,
                rounded: 'lg',
              }}
            >
              {label}
            </Tabs.Trigger>
          ))}
        </Tabs.List>

        {TAB_ITEMS.map(({ value, content }) => (
          <AnimatedTabContent key={value} value={value}>
            {content}
          </AnimatedTabContent>
        ))}

      </Tabs.Root>
    </>
  )
};

export default ProfileSettings;