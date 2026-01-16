import { Button, DownloadCsvButton, MoreButton } from "@/components/ui/button";
import { PageTitle } from "@/components/ui/page-title";
import { ProgressCircle } from "@/components/ui/progress-circle";
import { Box, Dialog, Flex, Grid, HStack, Text } from "@chakra-ui/react";
import flexBg from '@/assets/bgs/gradient-bg.png';
import { SearchInput } from "@/components/ui/search-input";
import { DataTable } from "@/components/ui/data-table";
import { useColumns } from "./column";
import { leaveHistory } from "@/utils/data";
import { useState } from "react";
import { RequestLeave } from "./request-leave-modal";


export default function LeaveManagement() {
    const columns = useColumns();
    const [requestLeave, setRequestLeave] = useState(false);

    return (
        <>
            <HStack justify={'space-between'}>
                <PageTitle mb={8} title="Leave Management" subText="View and manage your compensations." />
                <Button variant={'primary'} children={'Request Leave'} onClick={() => setRequestLeave(true)} />
            </HStack>
            <Grid templateColumns={'repeat(2,1fr)'} gap={4}>
                {leaves.map((leave) =>
                (<Flex p={6} rounded={'xl'} border={'1px solid #EAECF0'} justify={'space-between'}>
                    <HStack>
                        <ProgressCircle color={'#7F56D9'} cap={'round'} showValueText value={leave.daysOff} />
                        <Text ml={2} fontSize={'18px'} fontWeight={'semibold'}>{leave.name}</Text>
                    </HStack>
                    <HStack color={'#344054'}>
                        <>
                            <Text>{leave.daysOff}</Text>
                            <Text>of </Text>
                            <Text>{leave.totalDays} Day(s)</Text>
                        </>
                        <MoreButton />
                    </HStack>
                </Flex>))}
            </Grid>
            <Flex mt={8} bg='white' border='1px solid #EAECF0' rounded='16px' px={6} py={4}>
                <Box w={'209px'}>
                    <PageTitle title="Applied Leave" fontSize={'18px'} subText="Set how you receive your compensation." />
                </Box>
                <Box
                    backgroundImage={`url(${flexBg})`}
                    backgroundSize="cover"
                    backgroundPosition="center"
                    rounded='8px'
                    w={'full'}
                    color={'white'}
                    p={4}
                >
                    <HStack justify={'space-between'}>
                        <Box>
                            <Text>Sabbatical</Text>
                            <Flex gap={2} fontSize={'14px'}>
                                <Text>Start: 30th June, 2025</Text>
                                <Text>Return: 18th July, 2025</Text>
                            </Flex>
                        </Box>
                        <Button variant={'outline'} children={'Edit'}></Button>
                    </HStack>
                </Box>
            </Flex>
            <Box mt={8} bg='white' border='1px solid #EAECF0' rounded='16px' px={6} py={4}>
                <HStack justify={'space-between'}>
                    <PageTitle title="Leave History" fontSize={'18px'} subText="List of times i’ve taken leave" />
                    <Flex gap={2}>
                        <SearchInput />
                        <DownloadCsvButton onClick={() => { }} />

                    </Flex>
                </HStack>
                <DataTable columns={columns} data={leaveHistory} />
            </Box>
            <Dialog.Root open={requestLeave} onOpenChange={() => setRequestLeave(!requestLeave)}>
                <Dialog.Backdrop />
                <Dialog.Positioner>
                    <Dialog.Content>
                        <RequestLeave />
                    </Dialog.Content>
                </Dialog.Positioner>
            </Dialog.Root>
        </>
    )
}

const leaves = [
    { id: 1, name: 'Maternity Leave', daysOff: 40, totalDays: 135 },
    { id: 2, name: 'Compassionate Leave', daysOff: 10, totalDays: 100 },
    { id: 3, name: 'Examination Leave', daysOff: 50, totalDays: 100 },
    { id: 4, name: 'Annual Leave', daysOff: 20, totalDays: 20 },
]