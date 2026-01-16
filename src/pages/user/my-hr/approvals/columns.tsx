import { Leave } from "@/utils/model"
import { Box, Center, Circle, createListCollection, Flex, Image, Portal, Select, Text } from "@chakra-ui/react";
import { ColumnDef } from "@tanstack/react-table"
import { useState } from "react";

const statuses = createListCollection({
    items: [
        { status: 'Rejected', value: 'rejected', color: 'red.500' },
        { status: 'Approved', value: 'approved', color: 'green.500' },
        { status: 'In Review', value: 'in review', color: 'yellow.500' },
    ]
})

export const useColumns = (): ColumnDef<Leave, unknown>[] => {

    return [
        {
            accessorKey: 'employee',
            header: 'Employee Name',
            cell: ({ row }) => {
                const applicant = row.original.employee;
                return (
                    <Flex>
                        <Center mr={2}>
                            <Image boxSize='40px' src={applicant.image} />
                        </Center>
                        <Box>
                            <Text color={'#101828'} fontWeight='medium'>
                                {applicant.name}
                            </Text>
                            <Text fontSize='sm' color='gray.500'>
                                ID- 0345
                            </Text>
                        </Box>
                    </Flex>
                );
            },
        },
        {
            accessorKey: 'handover',
            header: 'Handover Personnel',
            cell: ({ row }) => {
                const applicant = row.original.handover;
                return (
                    <Flex>
                        <Center mr={2}>
                            <Image boxSize='40px' src={applicant.image} />
                        </Center>
                        <Box>
                            <Text color={'#101828'} fontWeight='medium'>
                                {applicant.name}
                            </Text>
                            <Text fontSize='sm' color='gray.500'>
                                ID- 0345
                            </Text>
                        </Box>
                    </Flex>
                );
            },
        },
        {
            accessorKey: 'leaveType',
            header: 'Leave Type',
            cell: ({ row }) => row.getValue('leaveType'),
        },
        {
            accessorKey: 'duration',
            header: 'Duration',
            cell: ({ row }) => row.getValue('duration'),
        },
        {
            accessorKey: 'startDate',
            header: 'Start Date',
            cell: ({ row }) => row.getValue('startDate'),
        },
        {
            accessorKey: 'returnDate',
            header: 'Return Date',
            cell: ({ row }) => row.getValue('returnDate'),
        },
        {
            accessorKey: 'hrApproval',
            header: "HR's Approval",
            cell: ({ row }) => {
                const status = statuses.items.find((status) => status.status === row.original.hrApproval)?.value
                const [selectedStatus, setSelectedStatus] = useState<string[]>([status || 'inreview']);
                console.log(selectedStatus)
                return (
                    <Select.Root value={selectedStatus} onValueChange={(e) => setSelectedStatus(e.value)} collection={statuses} className="w-[143px]" border={'1px solid'} rounded={'lg'} color={statuses.items.find((status) => status.value === selectedStatus[0])?.color} borderColor={statuses.items.find((status) => status.value === selectedStatus[0])?.color} size="md" >
                        <Select.HiddenSelect />
                        <Select.Control>
                            <Select.Trigger>
                                <Select.ValueText className="capitalize flex items-center" mx={3} fontWeight={'bold'} color={statuses.items.find((status) => (status.value || status.status) === selectedStatus[0])?.color} ><Circle
                                    bg={statuses.items.find((status) => (status.value || status.status) === selectedStatus[0])?.color}
                                    w={'8px'}
                                    h={'8px'}
                                    mr={'7px'}
                                />{selectedStatus}</Select.ValueText>
                            </Select.Trigger>
                            <Select.IndicatorGroup>
                                <Select.Indicator />
                            </Select.IndicatorGroup>
                        </Select.Control>
                        <Portal>
                            <Select.Positioner>
                                <Select.Content>
                                    {statuses.items.map((status) => (
                                        <Select.Item className="justify-start" color={status.color} fontWeight={'bold'} item={status} key={status.status}>
                                            <Circle
                                                bg={status.color}
                                                w={'8px'}
                                                h={'8px'}
                                                mr={'5px'}
                                            />
                                            {status.status}
                                            <Select.ItemIndicator />
                                        </Select.Item>
                                    ))}
                                </Select.Content>
                            </Select.Positioner>
                        </Portal>
                    </Select.Root>

                )
            },
        }
    ]
}