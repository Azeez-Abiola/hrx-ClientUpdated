import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Box, HStack, Flex, Stack, Text, IconButton, Tabs } from "@chakra-ui/react"
import { Button, MoreButton } from "@/components/ui/button";
import { MdArrowOutward } from "react-icons/md";
import { IoChevronForwardSharp } from "react-icons/io5";
import { PageTitle } from "@/components/ui/page-title";
import { ProgressBar, ProgressRoot } from "@/components/ui/progress";
import { Divider } from "@/components/ui/divider";
import { Avatar } from "@/components/ui/avatar";
import { SectionBox } from "@/components/ui/section-box";
import { SearchInput } from "@/components/ui/search-input";
import { AnimatedTabContent } from "@/components/common/tab/animated-tab-content";
import { InternalNews } from "@/components/collection/internal-news";
import flexBg from '@/assets/bgs/gradient-bg.png';
import sapImg from "@/assets/images/sap.png";
import sopImg from "@/assets/images/sop.png";
import performanceImg from "@/assets/images/performance.png";
import useAuthStore from "@/store/auth";
import { Badge } from "@/components/ui/badge";

type TabKey = "internal-news" | "policy-update" | "internal-memos" | "town-hall" | "team-events";

type TabItem = {
  label: string;
  value: TabKey;
  content: React.ReactNode;
};

const TAB_ITEMS: TabItem[] = [
  { label: "Internal News", value: "internal-news", content: <InternalNews /> },
  { label: "Policy Update", value: "policy-update", content: <InternalNews /> },
  { label: "Internal Memos", value: "internal-memos", content: <InternalNews /> },
  { label: "Town Hall", value: "town-hall", content: <InternalNews /> },
  { label: "Team Events", value: "team-events", content: <InternalNews /> },
];

const UserDashboard = () => {
  const { user } = useAuthStore();
  const initials = `${user?.firstName || ''} ${user?.lastName || ''}`.toUpperCase();

  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabKey>('internal-news');

  const profile = [
    { label: 'Department', value: '1879 Tech Hub' },
    { label: 'Location', value: 'Lagos, Nigeria' },
    { label: 'Role', value: 'Product Designer' },
    { label: 'Line Manager', value: 'Jerry Uke' },
  ];

  const dashboardActions = [
    { label: 'Request Leave', icon: '/icons/umbrella.svg' },
    { label: 'Set KPIs', icon: '/icons/percentage.svg' },
    { label: 'Take Appraisal', icon: '/icons/file.svg' },
    { label: 'Document Center', icon: '/icons/receipt.svg' },
  ];

  const businessApps = [
    { label: 'Ops Compass', icon: '/icons/apps/ops-compass.png' },
    { label: 'E-Tender', icon: '/icons/apps/e-tender.png' },
    { label: 'Risk radar', icon: '/icons/apps/risk-radar.png' },
    { label: 'Snag Reporting', icon: '/icons/apps/snag-reporting.png' },
    { label: 'Contract Management System', icon: '/icons/apps/risk-radar.png' },
  ];

  const directory = [
    { avatar: '/images/anthony.png', firstName: 'Teniola', lastName: 'Kalaro', department: 'Tech Hub', role: 'Intern, FE Dev' },
    { avatar: '/images/boss.png', firstName: 'Jerry', lastName: 'Uke', department: 'Corporate Affairs', role: 'Project Manager' },
    { avatar: '/images/jerry.png', firstName: 'Lana', lastName: 'Steiner', department: 'Finance', role: 'Head, Creative and Comms' },
    { avatar: '/images/micahel.png', firstName: 'Saturday', lastName: 'Sunday', department: 'Tech Hub', role: 'Senior VFX Engineer' },
    { avatar: '/images/debira.png', firstName: 'Adedeji', lastName: 'Taiwo', department: 'Legal', role: 'Intern, Business Tech' },
  ];

  const learning = [
    { icon: '/icons/onboarding.svg', title: 'Onboarding Resource' },
    { icon: '/icons/tracking.svg', title: 'Course Enrolment & Tracking' },
    { icon: '/icons/training.svg', title: 'Training Materials/Programs' },
  ];

  const upcoming = [
    { image: sapImg, title: 'SAP 101', date: '15th Aug, 2025' },
    { image: sopImg, title: 'Processes and SOPs', date: '21st Aug, 2025' },
    { image: performanceImg, title: 'Performance Management', date: '4th Sept, 2025' },
  ]

  return (
    <Stack gap={4} >
      <Box
        backgroundImage={`url(${flexBg})`}
        backgroundSize="cover"
        backgroundPosition="center"
        rounded='8px'
      >
        <Flex justify='space-between' align='center' p={4}>
          <HStack>
            <Avatar src='/images/anthony.png' name={initials} />
            <PageTitle title={`${user?.firstName} ${user?.lastName}`} subText={user?._id} titleColor='#FFFFFF' subTextColor='#FFFFFF' />
          </HStack>

          <Box bg='#FFFFFF1A' rounded='8px' px={4}>
            <HStack align='center'>
              {profile.map((p, i) => (
                <React.Fragment key={i}>
                  <Stack gap={0}>
                    <Text className='text-xs text-white'>{p.label}</Text>
                    <Text className='text-white font-semibold'>{p.value}</Text>
                  </Stack>
                  {i < profile.length - 1 && (
                    <Divider orientation="vertical" height="40px" borderColor="white" mx={4} />
                  )}
                </React.Fragment>
              ))}
            </HStack>
          </Box>

          <Button variant='outline' icon={<IoChevronForwardSharp />} iconPosition='right' onClick={() => navigate('/profile-settings')}>
            Edit Profile
          </Button>
        </Flex>
      </Box>

      <SectionBox className="!bg-[#F9FAFB] flex justify-center">
        <HStack>
          {dashboardActions.map((tab, index) => (
            <Button
              key={index}
              size='xl'
              variant='outline'
              icon={<img src={tab.icon} alt={tab.label} className="h-[48px] w-[48px]" />}
            >
              {tab.label}
            </Button>
          ))}
        </HStack>
      </SectionBox>

      <Divider my={0} />

      <Flex justify='center' gap={4}>
        <SectionBox w='759px'>
          <Flex justify='space-between' mb={4}>
            <PageTitle title="Internal Directory" fontSize='18px' />
            <HStack>
              <SearchInput />
              <MoreButton />
            </HStack>
          </Flex>
          {directory.map((dir, index) => (
            <>
              <Flex key={index} justify='space-between' align='center'>
                <HStack gap='5rem'>
                  <HStack w='241px'>
                    <Avatar src={dir.avatar} name={initials} />
                    <PageTitle title={`${dir.firstName} ${dir.lastName}`} subText={dir.role} fontSize='16px' fontWeight='medium' />
                  </HStack>
                  <Text className="text-[#475467]">{dir.department}</Text>
                </HStack>
                <HStack gap={3}>
                  <img src="/icons/chat.svg" alt="chat" /><img src="/icons/email.svg" alt="email" /><img src="/icons/call.svg" alt="call" />
                </HStack>
              </Flex>
              {index < directory.length && (
                <Divider my={2} />
              )}
            </>
          ))}
          <Flex justify='end'>
            <Button variant='purplePlain'>
              View all
            </Button>
          </Flex>
        </SectionBox>

        <SectionBox w='409px'>
          <HStack justify='space-between' pb={4}>
            <PageTitle title="Line of Business Apps" fontSize='18px' />
            <MoreButton />
          </HStack>
          <Stack gap={2}>
            {businessApps.map((app, index) => (
              <Box className="bg-white border rounded-[12px] p-3 flex justify-between" borderColor='#EAECF0' key={index}>
                <HStack>
                  <img src={app.icon} alt={app.label} />
                  <Text className="text-dark font-semibold">{app.label}</Text>
                </HStack>
                <IconButton variant='ghost'>
                  <MdArrowOutward />
                </IconButton>
              </Box>
            ))}
          </Stack>
        </SectionBox>
      </Flex>

      <Flex justify='center' gap={4}>
        <SectionBox w='409px'>
          <HStack justify='space-between'>
            <PageTitle title="Appraisal Status" fontSize="18px" />
            <Button onClick={() => navigate('/user/performance/okr/new')}>Create OKR</Button>
          </HStack>
          <Stack gap={4}>
            <Stack gap={0} py={4}>
              <Text className="text-[#101828] font-semibold text-sm">Mid Year Performance Review</Text>
              <Text className="text-[#475467] text-sm">Year: 2025</Text>
            </Stack>
            <HStack className="bg-[#F9FAFB] rounded-[8px] p-2">
              <ProgressRoot w='320px' h='14px' colorPalette='purple'>
                <ProgressBar />
              </ProgressRoot>
              <span className="text-[#344054]">50%</span>
            </HStack>
            <SectionBox>
              <HStack justify='space-between' mb={2}>
                <Text className="font-semibold text-sm">Total Objectives</Text>
                <Text className="text-[#475467] text-sm">12</Text>
              </HStack>
              <HStack justify='space-between'>
                <Text className="font-semibold text-sm">Total Key Results</Text>
                <Text className="text-[#475467] text-sm">145</Text>
              </HStack>
            </SectionBox>
            <SectionBox>
              <Stack>
                <Text className="font-semibold text-sm">2025 Mid-Year Performance Review</Text>
                <Text className="text-[#475467] text-sm">Starts: Monday, 30th June, 2025</Text>
                <HStack>
                  <Text className="text-[#475467] text-sm">Ends: Thursday, 31 July, 2025</Text>
                  <Badge variant='success'>10 Days Left</Badge>
                </HStack>
              </Stack>
            </SectionBox>
          </Stack>

          <Divider my={2} />

          <Flex justify='end'>
            <Button variant='purplePlain' onClick={() => navigate('/user/performance/appraisal')}>
              View all
            </Button>
          </Flex>
        </SectionBox>

        <SectionBox w='759px'>
          <HStack justify='space-between' mb={3}>
            <PageTitle title="Communication and Announcements" fontSize="18px" />
            <Button variant="purplePlain">View All</Button>
          </HStack>

          <Tabs.Root
            value={activeTab}
            onValueChange={(e) => setActiveTab(e.value as TabKey)}
            lazyMount
            unmountOnExit
            variant='plain'
          >
            <Tabs.List className='gap-x-10 w-full p-1 px-2 border bg-[#F9FAFB] rounded-xl font-semibold text-[#667085]' borderColor='#EAECF0'>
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
        </SectionBox>
      </Flex>

      <Flex justify='center' gap={4}>
        <SectionBox w='712px'>
          <HStack justify='space-between' mb={3}>
            <PageTitle title="Learning & Development" fontSize='18px' />
            <HStack>
              <Button variant="purplePlain" children="View all" />
              <Button variant="primary" children="Request Training" />
            </HStack>
          </HStack>
          <HStack justify='center'>
            {learning.map((l, index) => (
              <SectionBox w='213px' h='257px' key={index} position='relative'>
                <img src={l.icon} />
                <Text className="font-bold mt-2">{l.title}</Text>
                <HStack className="absolute bottom-4 bg-[#F9FAFB] rounded-[8px] p-2">
                  <img src='/icons/pdf.png' />
                  <Text className="text-dark font-medium">24 Documents</Text>
                </HStack>
              </SectionBox>
            ))}
          </HStack>
        </SectionBox>

        <SectionBox w='492px'>
          <HStack justify='space-between' mb={6}>
            <PageTitle title="Upcoming Courses" fontSize='18px' />
            <SearchInput />
          </HStack>
          {upcoming.map((u, index) => (
            <>
              <Flex justify='space-between' align='center' key={index}>
                <HStack>
                  <Box className="w-[40px] h-[40px] rounded-lg" bg={`url(${u.image})`} />
                  <Text className="text-dark">{u.title}</Text>
                </HStack>
                <Text className="text-[#475467]">{u.date}</Text>
              </Flex>
              {index < upcoming.length && (
                <Divider my={4} />
              )}
            </>
          ))}
          <Flex justify='end'>
            <Button variant='purplePlain'>
              View all
            </Button>
          </Flex>
        </SectionBox>
      </Flex>
    </Stack>
  )
};

export default UserDashboard;