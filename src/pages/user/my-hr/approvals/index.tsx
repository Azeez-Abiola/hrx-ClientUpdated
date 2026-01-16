import { AnimatedTabContent } from "@/components/common/tab/animated-tab-content";
import { GradientTab } from "@/components/common/tab/gradient-tab";
import { Badge } from "@/components/ui/badge";
import { Button, DownloadCsvButton } from "@/components/ui/button";
import { DataTable } from "@/components/ui/data-table";
import { PageTitle } from "@/components/ui/page-title";
import { SearchInput } from "@/components/ui/search-input";
import { Box, Flex, HStack, IconButton, Tabs } from "@chakra-ui/react";
import { useState } from "react";
import { BiChevronUp } from "react-icons/bi";
import { useColumns } from "./columns";
import { leave } from "@/utils/data"


export default function Approvals() {
    const [activeTab, setActiveTab] = useState('all-request');
    const columns = useColumns()
    return (
        <>
            <HStack justifyContent={'space-between'}>
                <PageTitle title="Approvals" subText="Request and track your job applications " />
                <Button variant="primary">Submit Request</Button>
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
                    <Box bg='white' border={'1px solid #EAECF0'} rounded={'16px'} mt={4} p={4}>
                        <HStack justify={'space-between'}>
                            <PageTitle title='Leave Requests' spacing={0} fontSize={'18px'} subText="List of employees currently on leave" />
                            <Flex gap={2}>
                                <SearchInput />
                                <DownloadCsvButton onClick={() => ''} />
                                <IconButton border={'1px solid #D0D5DD'} bg={'#F9FAFB'} rounded={'8px'} onClick={() => ''} ><BiChevronUp /></IconButton>
                            </Flex>
                        </HStack>
                        <DataTable data={leave} columns={columns} />
                    </Box>
                </AnimatedTabContent>
            </Tabs.Root>
        </>
    )
}