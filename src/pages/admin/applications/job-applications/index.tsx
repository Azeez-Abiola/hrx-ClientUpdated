import { HorizontalCards } from "@/components/common/cards/horizontal-cards";
import MetricCard from "@/components/common/cards/metric-card"
import { PageTitle } from "@/components/common/page-title";
import { Button, MoreButton } from "@/components/ui/button";
import { SearchInput } from "@/components/ui/search-input";
import { Box, Flex, HStack, IconButton } from "@chakra-ui/react";
import { useState } from "react";
import { FaPlus } from "react-icons/fa6";
import { FiDownloadCloud } from "react-icons/fi";
import { GoColumns, GoRows } from "react-icons/go";
import { useNavigate } from "react-router";


const JobApplications = () => {
  const navigate = useNavigate()
  const [verticalCard, setVerticalCard] = useState(false)
  return (
    <Box>
      <PageTitle title="Job Applications" />
      <HStack mt={'24px'} w={"full"}>
        <MetricCard cardData={cardData} defaultWidth={'311px'} />
      </HStack>
      <Flex justify="space-between" mb={4} my={2} py={10} borderBottom={'1px solid #EAECF0'} >
        <PageTitle
          title="Job Openings"
          fontSize="20px"
        />

        <HStack gap={3} align="center">
          <SearchInput />
          <Flex>
            <IconButton onClick={() => setVerticalCard(false)} bg={verticalCard ? 'white' : '#EAECF0'}><GoRows /></IconButton>
            <IconButton onClick={() => setVerticalCard(true)} bg={!verticalCard ? 'white' : '#EAECF0'}><GoColumns /></IconButton>
          </Flex>
          <Button variant="ghost" icon={<FiDownloadCloud />}>
            Download CSV
          </Button>
          <Button onClick={() => navigate('/admin/applications/new')} icon={<FaPlus />}>
            Create Application
          </Button>
          <MoreButton />
        </HStack>
      </Flex>

      <HorizontalCards cardData={roleData} verticalCard={verticalCard} onClick={() => navigate('/admin/applications/jobs/openings')} />
    </Box>
  )
}

const users = [
  '/images/teni.png',
  '/images/jerry.png',
  '/images/debira.png',
  '/images/saturday.png',
  '/images/taiwo.png',
  '/images/admin.png',
  '/images/anthony.png',
  '/images/boss.png',
  '/images/micheal.png',
  '/images/temara.png',
  '/images/teni.png',
  '/images/jerry.png',
  '/images/debira.png',
  '/images/saturday.png',
  '/images/taiwo.png',
  '/images/admin.png',
  '/images/anthony.png',
  '/images/boss.png',
  '/images/micheal.png',
  '/images/temara.png',
];

const cardData = [
  {
    icon: '/icons/briefcase.svg',
    title: 'New Applicants',
    number: 462,
  },
  {
    icon: '/icons/invitedapplicantsicon.svg',
    title: 'Invited Applicants',
    number: 20,
  },
  {
    icon: '/icons/recruitmentrequestsicon.svg',
    title: 'Recruitment Requests',
    number: 12,
    users,
  },
  {
    icon: '/icons/recentusericon.svg',
    title: 'Hiring Managers',
    number: 8,
    users,
  },
];

export const roleData = [
  {
    title: 'Maintenance Supervisor (Electrical)',
    description:
      'Carry out maintenance of all electrical and automated equipments and their controls while ensuring high equipment relaibility, high product quality, zero safety.',
    number: 12,
    users,
  },
  {
    title: 'Mill Electrical Engineer',
    description:
      'Carry out an acceptable standard of engineering maintenance practice – mechanical & electrical for plant, machinery, vehicles and facilities making them available for',
    number: 10,
    users,
  },
  {
    title: 'Area Sales Representative, Ikeja',
    description:
      'Successful Sales of company’s products, retention of current customers and development of new accounts with emphasis on farm interface for the quantum growth of LSF',
    number: 13,
    users,
  },
  {
    title: 'Area Sales Representative, Ikeja',
    description:
      'Successful Sales of company’s products, retention of current customers and development of new accounts with emphasis on farm interface for the quantum growth of LSF',
    number: 13,
    users,
  },
];
{
  title: 'Maintenance Supervisor (Electrical)',
    description:
  'Carry out maintenance of all electrical and automated equipments and their controls while ensuring high equipment relaibility, high product quality, zero safety.',
    number: 12,
      users,
  },
{
  title: 'Mill Electrical Engineer',
    description:
  'Carry out an acceptable standard of engineering maintenance practice – mechanical & electrical for plant, machinery, vehicles and facilities making them available for',
    number: 10,
      users,
  },
{
  title: 'Area Sales Representative, Ikeja',
    description:
  'Successful Sales of company’s products, retention of current customers and development of new accounts with emphasis on farm interface for the quantum growth of LSF',
    number: 13,
      users,
  },
{
  title: 'Area Sales Representative, Ikeja',
    description:
  'Successful Sales of company’s products, retention of current customers and development of new accounts with emphasis on farm interface for the quantum growth of LSF',
    number: 13,
      users,
  },
];

export default JobApplications;
export default JobApplications;
