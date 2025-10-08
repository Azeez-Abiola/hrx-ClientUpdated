import { HorizontalCards } from "@/components/common/cards/horizontal-cards"
import { PageTitle } from "@/components/common/page-title";
import { MoreButton } from "@/components/ui/button";
import { SearchInput } from "@/components/ui/search-input";
import { Box, Breadcrumb, Flex, HStack, IconButton } from "@chakra-ui/react";
import { useState } from "react";
import { GoColumns, GoRows } from "react-icons/go";
import { RiHome6Line } from "react-icons/ri";


export const CompletedInterviews = () => {
    const [verticalCard, setVerticalCard] = useState(false);
    return (
        <>
            <Breadcrumb.Root>
                <Breadcrumb.List>
                    <Breadcrumb.Item><Breadcrumb.Link><RiHome6Line /></Breadcrumb.Link></Breadcrumb.Item>
                    <Breadcrumb.Separator />
                    <Breadcrumb.Item><Breadcrumb.Link href="/admin/applications/interviews">Interviews</Breadcrumb.Link></Breadcrumb.Item>
                    <Breadcrumb.Separator />
                    <Breadcrumb.Item><Breadcrumb.CurrentLink fontWeight={"semibold"}>New Interviews</Breadcrumb.CurrentLink></Breadcrumb.Item>
                </Breadcrumb.List>
            </Breadcrumb.Root>
            <Flex justify="space-between" mb={4} my={2} py={10} borderBottom={'1px solid #EAECF0'} >
                <PageTitle title="Completed Interviews" fontSize={'30px'} />
            </Flex>
            <Box bg="white" border="1px solid #EAECF0" rounded="16px" my={6} px={6} py={4}>
                <Flex justify="space-between" mb={4}>
                    <PageTitle
                        title="Interview History"
                        subText="List of all interviews done in the past"
                        fontSize="20px"
                    />

                    <HStack gap={3} align="center">
                        <Flex>
                            <IconButton onClick={() => setVerticalCard(false)} bg={verticalCard ? 'white' : '#EAECF0'}><GoRows /></IconButton>
                            <IconButton onClick={() => setVerticalCard(true)} bg={!verticalCard ? 'white' : '#EAECF0'}><GoColumns /></IconButton>
                        </Flex>
                        <SearchInput />
                        <MoreButton />
                    </HStack>
                </Flex>
                <Box bg="white">
                    <HorizontalCards verticalCard={verticalCard} cardData={roleData} />
                </Box>
            </Box>
        </>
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

export const roleData = [
    {
        title: 'Callover Supervisor',
        number: 12,
        users,
        location: 'UAC House Marina',
        time: '20th June, 2025 - 12th July, 20251',
        type: 'Physical'
    },
    {
        title: 'Mill Electrical Engineer',
        number: 10,
        users,
        location: 'UAC House Marina',
        time: '20th June, 2025 - 12th July, 20251',
        type: 'Virtual'
    },
    {
        title: 'Area Sales Representative, Ikeja',
        number: 13,
        users,
        location: 'UAC House Marina',
        time: '20th June, 2025 - 12th July, 20251',
        type: 'Virtual'
    },
    {
        title: 'Area Sales Representative, Ikeja',
        number: 13,
        users,
        location: 'UAC House Marina',
        time: '20th June, 2025 - 12th July, 20251',
        type: 'Virtual'
    },

]