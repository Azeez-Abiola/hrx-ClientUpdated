import { Box, Center, Flex, Grid, HStack, Image, Stack, Text } from "@chakra-ui/react"
import { MoreButton, RightButton } from "@/components/ui/button"
import { LuCalendar, LuMapPin } from "react-icons/lu"


interface CardProps {
    title: string
    description?: string
    number: number
    users?: string[]
    location?: string
    time?: string
    type?: string
}
interface HorizontalCardsProps {
    cardData: CardProps[]
    verticalCard?: boolean
    onClick?: () => void
}

export const HorizontalCards = ({ cardData, verticalCard, onClick }: HorizontalCardsProps) => {
    const interviewTypes = ['Virtual', 'Physical']
    return (
        <Stack color={'black'} w={'100%'}>
            <Grid templateColumns={verticalCard ? 'repeat(3, 1fr)' : 'repeat(1, 1fr)'} gap={'1rem'}>
                {cardData.map((card, index) => {
                    const displayUsers = card.users?.slice(0, 5) || [];
                    const extraCount = (card.users?.length || 0) - 5;
                    return (
                        <Flex key={index} w={'full'} direction={verticalCard ? "column" : "row"} bg="white" border={'1px solid #EAECF0'} borderRadius="12px" justifyContent={verticalCard ? 'start' : 'space-between'} p="24px">
                            <Stack gap={4} w={'100%'} >
                                <Text fontSize="18px" className="flex" fontWeight="semibold" color="gray.600">
                                    {card.title}
                                    {card.type && <Text bg={card.type === interviewTypes[0] ? '#FFE7E7' : '#ECFDF3'} border={card.type === interviewTypes[0] ? '1px solid #B34417' : '1px solid #ABEFC6'} className="ml-5  border rounded-lg text-[12px] justify-center items-center px-2  h-[26px]" fontSize="sm" fontWeight="medium" color={card.type === interviewTypes[0] ? '#B34417' : '#067647'}>
                                        {card.type}
                                    </Text>}
                                </Text>
                                {card.description && <Text fontSize="14px" w={verticalCard ? '100%' : '50rem'} overflow={'ellipsis'} color="gray.600">
                                    {card.description}
                                </Text>}
                                <Stack direction={verticalCard ? "column" : "row"}>{card.location && <Text justifyContent={verticalCard ? 'start' : 'center'} className="mr-2 flex items-center " fontSize="sm" fontWeight="medium" color="gray.600">
                                    <Center className="mr-2 border border-[#EAECF0] size-[28px] rounded-md text-[20px]" shadow={'0px 0.58px 1.17px 0px #1018280D'}><LuMapPin size={16} /></Center>{card.location}
                                </Text>}
                                    {card.time && <Text justifyContent={verticalCard ? 'start' : 'center'} className="flex items-center" fontSize="sm" fontWeight="medium" color="gray.600">
                                        <Center className="mr-2 border border-[#EAECF0] size-[28px] rounded-md text-[20px]" shadow={'0px 0.58px 1.17px 0px #1018280D'}><LuCalendar size={16} /></Center>{card.time}
                                    </Text>}
                                </Stack>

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
                                <RightButton onClick={() => onClick && onClick()} /></HStack>
                        </Flex>
                    )
                })}</Grid>

        </Stack>
    )
}