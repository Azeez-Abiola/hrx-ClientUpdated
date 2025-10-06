import { Box, Flex, Grid, HStack, IconButton, Image, Stack, Text } from "@chakra-ui/react"
import { PageTitle } from "../page-title"
import { SearchInput } from "@/components/ui/search-input"
import { FaPlus } from "react-icons/fa6"
import { Button, MoreButton, RightButton } from "@/components/ui/button"
import { FiDownloadCloud } from "react-icons/fi"
import { GoRows, GoColumns } from "react-icons/go"
import { useState } from "react"
import { useNavigate } from "react-router"

interface CardProps {
    title: string
    description: string
    number: number
    users?: string[]
}
interface HorizontalCardsProps {
    cardData: CardProps[]
}

export const HorizontalCards = ({ cardData }: HorizontalCardsProps) => {
    const [verticalCard, setVerticalCard] = useState(false)
    const navigate = useNavigate()
    return (
        <Stack color={'black'} w={'100%'}>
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
                    <Button onClick={() => navigate("/admin/applications/new")} icon={<FaPlus />} iconColor="white">
                        Create Application
                    </Button>
                    <MoreButton />
                </HStack>
            </Flex>
            <Grid templateColumns={verticalCard ? 'repeat(3, 1fr)' : 'repeat(1, 1fr)'} gap={'1rem'}>{cardData.map((card, index) => {
                const displayUsers = card.users?.slice(0, 5) || [];
                const extraCount = (card.users?.length || 0) - 5;
                return (
                    <Flex key={index} w={'full'} direction={verticalCard ? "column" : "row"} bg="white" border={'1px solid #EAECF0'} borderRadius="12px" justifyContent={'space-between'} p="24px">
                        <Stack gap={4} w={verticalCard ? '100%' : '50rem'}>
                            <Text fontSize="xl" fontWeight="bold" color="gray.600">
                                {card.title}
                            </Text>
                            <Text fontSize="14px" w={verticalCard ? '100%' : '50rem'} overflow={'ellipsis'} color="gray.600">
                                {card.description}
                            </Text>
                        </Stack>
                        <HStack mt={5}>
                            <Flex bg={'#F9FAFB'} w={'290px'} color={'#475467'} rounded={'8px'} px={4} alignItems={'center'} h={'55px'} justifyContent={'space-between'}>
                                <Text fontSize={'sm'} mr={5}>{card.number} Applicants</Text>
                                {card.users && (
                                    <Flex>
                                        {displayUsers.map((user, i) => (
                                            <Box
                                                key={i}
                                                boxSize={'32px'}
                                                borderRadius="full"
                                                overflow="hidden"
                                                border="2px solid white"
                                                ml={i === 0 ? "0" : "-10px"}
                                            >
                                                <Image src={user} alt={`User ${i + 1}`} />
                                            </Box>
                                        ))}

                                        {extraCount > 0 && (
                                            <Flex
                                                align="center"
                                                justify="center"
                                                boxSize="32px"
                                                bg="gray.200"
                                                color="gray.700"
                                                fontSize="xs"
                                                fontWeight="medium"
                                                borderRadius="full"
                                                border="2px solid white"
                                                ml="-10px"
                                            >
                                                +{extraCount}
                                            </Flex>
                                        )}

                                    </Flex>
                                )}
                            </Flex>
                            {!verticalCard && <MoreButton h='40px' />}
                            <RightButton /></HStack>
                    </Flex>
                )
            })}</Grid>

        </Stack>
    )
}