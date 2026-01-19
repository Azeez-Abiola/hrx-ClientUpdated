import { Handover } from "@/utils/model"
import { Box, Center, Circle, createListCollection, Flex, Image, Portal, Select, Text } from "@chakra-ui/react"
import { ColumnDef } from "@tanstack/react-table"
import { useState } from "react"

export const useColumns = (): ColumnDef<Handover, unknown>[] => {
    const statuses = createListCollection({
        items: [
            { status: 'Done', value: 'done', color: 'green.500' },
            { status: 'In Progress', value: 'in-progress', color: 'yellow.500' },
        ]
    })

    return [
        {
            accessorKey: 'checklist',
            header: 'Checklist',
            cell: (row: any) => (
                <Text
                    maxW={'403px'}
                    whiteSpace='wrap'
                    color={'#101828'}
                    fontWeight={'medium'}
                    lineHeight={'tall'}
                >
                    {row.getValue('checklist')}
                </Text>)
        },
        {
            accessorKey: 'timeline',
            header: 'Timeline',
            cell: ({ row }) => row.getValue('timeline')
        },
        {
            accessorKey: 'department',
            header: 'Department',
            cell: ({ row }) => row.getValue('department')
        },
        {
            accessorKey: 'assignee',
            header: 'Assignee',
            cell: ({ row }) => {
                const applicant = row.original.assignee;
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
            accessorKey: 'status',
            header: 'Status',
            cell: ({ row }) => {
                const status = statuses.items.find((status) => status.value === row.original.status)?.value
                const [selectedStatus, setSelectedStatus] = useState<string[]>([status || 'in-progress']);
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