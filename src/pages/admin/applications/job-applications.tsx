import { HorizontalCards } from "@/components/common/cards/horizontal-cards";
import MetricCard from "@/components/common/cards/metric-card"
import { PageTitle } from "@/components/common/page-title";
import { Box, HStack } from "@chakra-ui/react";


const JobApplications = () => {
    return (
        <Box>
            <PageTitle title="Job Applications" />
            <HStack mt={'24px'} w={"full"}>
                <MetricCard cardData={cardData} />
            </HStack>
            <HorizontalCards cardData={roleData} />
        </Box>
    )
}

const users = [
    "/images/teni.png",
    "/images/jerry.png",
    "/images/debira.png",
    "/images/saturday.png",
    "/images/taiwo.png",
    "/images/admin.png",
    "/images/anthony.png",
    "/images/boss.png",
    "/images/micheal.png",
    "/images/temara.png",
];

const cardData = [
    {
        icon: "/icons/briefcase.svg",
        title: "New Applicants",
        number: 462,
    },
    {
        icon: "/icons/invitedapplicantsicon.svg",
        title: "Invited Applicants",
        number: 20,
    },
    {
        icon: "/icons/recruitmentrequestsicon.svg",
        title: "Recruitment Requests",
        number: 12,
        users
    },
    {
        icon: "/icons/recentusericon.svg",
        title: "Hiring Managers",
        number: 8,
        users
    },
];

export const roleData = [
    {
        title: 'Maintenance Supervisor (Electrical)',
        description: 'Carry out maintenance of all electrical and automated equipments and their controls while ensuring high equipment relaibility, high product quality, zero safety.',
        number: 12,
        users
    },
    {
        title: 'Mill Electrical Engineer',
        description: 'Carry out an acceptable standard of engineering maintenance practice – mechanical & electrical for plant, machinery, vehicles and facilities making them available for',
        number: 10,
        users
    },
    {
        title: 'Area Sales Representative, Ikeja',
        description: 'Successful Sales of company’s products, retention of current customers and development of new accounts with emphasis on farm interface for the quantum growth of LSF',
        number: 13,
        users
    },
    {
        title: 'Area Sales Representative, Ikeja',
        description: 'Successful Sales of company’s products, retention of current customers and development of new accounts with emphasis on farm interface for the quantum growth of LSF',
        number: 13,
        users
    },

]

export default JobApplications