import { AnimatedTabContent } from '@/components/common/tab/animated-tab-content';
import { GradientTab } from '@/components/common/tab/gradient-tab';
import { Badge } from '@/components/ui/badge';
import { Button, MoreButton } from '@/components/ui/button';
import { DataTable } from '@/components/ui/data-table';
import { PageTitle } from '@/components/ui/page-title';
import { roleDatas, users } from '@/utils/data';
import { Box, Flex, HStack, IconButton, Tabs } from '@chakra-ui/react';
import { useState } from 'react';
import { useColumns } from './columns';
import { SearchInput } from '@/components/ui/search-input';
import { ListCard } from '@/components/common/cards/list-card';
import { GoColumns, GoRows } from 'react-icons/go';
import { useNavigate } from 'react-router-dom';

export default function ATS() {
    const [activeTab, setActiveTab] = useState('all-request');
    const columns = useColumns()
    const [verticalCard, setVerticalCard] = useState(false)
    const navigate = useNavigate()
    return (
        <>
            <HStack justify={'space-between'}>
                <PageTitle
                    title='Applicant Tracking System'
                    subText='Request and track your job applications '
                />
                <Button onClick={() => navigate('/user/my-hr/ats/request-hire')} variant='primary'>Request Hire</Button>
            </HStack>
            <Tabs.Root
                value={activeTab}
                onValueChange={(activeTab) => setActiveTab(activeTab.value)}
                lazyMount
                unmountOnExit
                variant='plain'
            >
                <Tabs.List
                    className='flex justify-start p-2 mt-4'
                    rounded={'4px'}
                    border={'1px solid #EAECF0'}
                    bg='white'
                    w='90vw'
                >
                    <GradientTab variant='secondary' value='all-request' activeTab={activeTab}>
                        All Requests <Badge variant='info'>4</Badge>
                    </GradientTab>
                    <GradientTab variant='secondary' value='interview-events' activeTab={activeTab}>
                        Interview Events
                    </GradientTab>
                    <GradientTab variant='secondary' value='case-studies' activeTab={activeTab}>
                        Case Studies <Badge variant='info'>2</Badge>
                    </GradientTab>
                    <GradientTab variant='secondary' value='completed-applications' activeTab={activeTab}>
                        Completed Applications
                    </GradientTab>
                </Tabs.List>
                <AnimatedTabContent value='all-request'>
                    <DataTable my={1} columns={columns} data={roleDatas} />
                </AnimatedTabContent>
                <AnimatedTabContent value='interview-events'>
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
                            <ListCard verticalCard={verticalCard} cardData={roleData} />
                        </Box>
                    </Box>
                </AnimatedTabContent>
                <AnimatedTabContent value='case-studies'>
                    <Box bg="white" border="1px solid #EAECF0" rounded="16px" my={6} px={6} py={4}>
                        <Flex justify="space-between" mb={4}>
                            <PageTitle
                                title="Case Studies"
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
                            <ListCard verticalCard={verticalCard} cardData={roleData} />
                        </Box>
                    </Box>
                </AnimatedTabContent>
            </Tabs.Root>
        </>
    );
}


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