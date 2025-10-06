import { HorizontalCards } from "@/components/common/cards/horizontal-cards"
import { PageTitle } from "@/components/common/page-title"
import { Button, MoreButton } from "@/components/ui/button"
import { SearchInput } from "@/components/ui/search-input"
import { Box, Flex, HStack, IconButton } from "@chakra-ui/react"
import { useState } from "react"
import { BsPlus } from "react-icons/bs"
import { FiCheckCircle } from "react-icons/fi"
import { GoColumns, GoRows } from "react-icons/go"

export const Interviews = () => {
    const [verticalCard, setVerticalCard] = useState(false)
    return (<>
        <Flex justifyContent={'space-between'} mb={8} alignContent={'center'} borderBottom={'1px solid #EAECF0'} py={'1rem'}>
            <PageTitle title="Interviews" />
            <HStack>
                <Button variant="ghost" icon={<FiCheckCircle />} >
                    Completed Interviews
                </Button>
                <Button variant="primary" icon={<BsPlus color="white" size={'20px'} />} children='Add Interview Event' />
            </HStack>
        </Flex>
        <Box bg="white" border="1px solid #EAECF0" rounded="16px" px={6} py={4}>
            <Flex justify="space-between" mb={4}>
                <PageTitle
                    title="Ongoing Interviews"
                    subText="List of all requested applications sent inList of all requested applications sent in"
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
        <Box bg="white" border="1px solid #EAECF0" rounded="16px" my={6} px={6} py={4}>
            <Flex justify="space-between" mb={4}>
                <PageTitle
                    title="Upcoming Interviews"
                    subText="List of all requested applications sent in"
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