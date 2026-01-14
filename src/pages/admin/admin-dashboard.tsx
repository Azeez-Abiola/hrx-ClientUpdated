import { useEffect, useMemo, useState } from 'react';
import { Box, Flex, Heading, HStack, Stack, Text } from '@chakra-ui/react';
import { PageTitle } from '@/components/ui/page-title';
import { Button } from '@/components/ui/button';
import flexBg from '@/assets/bgs/gradient-bg.png';
import AdminModules from '@/components/collection/admin-modules';
import MetricCard from '@/components/common/cards/metric-card';
import useUserStore from '@/store/users';
import { useFromLogin } from '@/hooks/useFromRoute';
import { Error } from '@/components/ui/error';
import { PageLoader } from '@/components/ui/loader';
import { Modal } from '@/components/ui/modal';
import { CreateAnnouncement } from './announcements/create-announcement';

function AdminDashboard() {
  const [isAnnouncementOpen, setIsAnnouncementOpen] = useState(false);

  const fromLogin = useFromLogin()
  const { usersMetrics, loading, fetchUsersMetrics, metricsError } = useUserStore();

  useEffect(() => {
    fetchUsersMetrics();
  }, [fetchUsersMetrics]);

  const cardData = useMemo(() => ([
    {
      icon: '/icons/users.svg',
      title: 'Employees',
      number: usersMetrics?.userCount ?? 0,
      users,
    },
    {
      icon: '/icons/briefcase.svg',
      title: 'Open Applicants',
      number: 12,
    },
    {
      icon: '/icons/umbrella.svg',
      title: 'Leave Requests',
      number: 32,
    },
    {
      icon: '/icons/document.svg',
      title: 'Policies & Document',
      number: 12,
      button: true,
      buttonText: 'Create New'
    },
  ]), [usersMetrics]);

  if (loading && fromLogin) return <PageLoader />
  if (metricsError) return <Error />;

  return (
    <Box maxW='1440px' margin='auto'>
      <Stack gap={8} px={12} py={6}>
        <Flex justify='space-between'>
          <PageTitle
            title='Dashboard'
            subText='Seamlessly manage the entire system by going through each module.'
          />
          <Modal
            open={isAnnouncementOpen}
            onOpenChange={setIsAnnouncementOpen}
            triggerContent="Create Announcement"
            modalContent={<CreateAnnouncement onClose={() => setIsAnnouncementOpen(false)} />}
          />
        </Flex>

        <MetricCard cardData={cardData} loading={loading} defaultWidth='311px' />

        <Box
          bgImage={`url(${flexBg})`}
          bgRepeat='no-repeat'
          bgPos='center'
          bgSize='cover'
          rounded='lg'
          w='full'
        >
          <Flex py={6} justify='space-between' align='center' overflowX='auto' position='relative'>
            <Stack px={6} w='50%'>
              <Heading as='h4' color='white'>
                Q2 Employee Performance Analysis
              </Heading>
              <Text color='white'>Connect your software with the cutting-edge technology</Text>
              <Button variant='outline' size='md'>
                Analyze Employee Perfromances
              </Button>
            </Stack>

            <Flex gap={4} overflowX='auto' minW='0'>
              {performances.map((performance, index) => (
                <HStack
                  key={index}
                  border='1px solid #FFFFFF33'
                  bg='#FFFFFF26'
                  rounded='lg'
                  p={3}
                  minW='260px'
                  gap={3}
                >
                  <img src='/icons/paper-clip.svg' alt='paper clip' />
                  <Stack gap={1}>
                    <Text fontSize='md' fontWeight='medium' color='white' whiteSpace='nowrap'>
                      {performance.heading}
                    </Text>
                    <Text color='white' fontSize='xs' whiteSpace='nowrap' fontWeight='light'>
                      {performance.subText}
                    </Text>
                  </Stack>
                </HStack>
              ))}
            </Flex>
          </Flex>
        </Box>

        <AdminModules />
      </Stack>
    </Box>
  );
}

const users = [
  '/images/admin.png',
  '/images/anthony.png',
  '/images/boss.png',
  '/images/debira.png',
  '/images/jerry.png',
  '/images/micheal.png',
  '/images/moshoud.png',
  '/images/saturday.png',
  '/images/taiwo.png',
  '/images/temara.png',
  '/images/teni.png',
];

const performances = [
  {
    heading: 'Admin and Facilities',
    subText: 'Custom assistance at scale',
  },
  {
    heading: 'Investor Relations',
    subText: 'Effective LLM',
  },
  {
    heading: 'Legal and Regulatory',
    subText: 'Innovation through access',
  },
];

export default AdminDashboard;
