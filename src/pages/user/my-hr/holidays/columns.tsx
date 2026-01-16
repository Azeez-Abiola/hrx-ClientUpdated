import { Circle, Flex, Text } from "@chakra-ui/react";
import { ColumnDef } from "@tanstack/react-table";
import { CgArrowDown } from "react-icons/cg";

export const useColumns = (): ColumnDef<any, unknown>[] => {
    const statuses = [
        {
            status: 'Past Event',
            bgColor: '#F9F5FF',
            borderColor: '#E9D7FE',
            color: '#6941C6',
            circleColor: '#9E77ED'
        },
        {
            status: 'Upcoming',
            color: '#067647',
            bgColor: '#ECFDF3',
            borderColor: '#ABEFC6',
            circleColor: '#17B26A'
        }
    ]
    return [
        {
            accessorKey: 'name',
            header: () => (
                <Text className="flex w-[462px] items-center capitalize">Name</Text>
            ),
            cell: ({ row }) => row.getValue('name'),
        },
        {
            accessorKey: 'status',
            header: () => (
                <Text className="flex items-center capitalize">Status<CgArrowDown /></Text>
            ),
            cell: ({ row }) => {
                const status = statuses.find((status) => status.status === row.getValue('status'))
                return (
                    <Flex
                        alignItems={'center'}
                        fontSize={'14px'}
                        fontWeight={'semibold'}
                        bg={status?.bgColor}
                        border={`1px solid ${status?.borderColor}`}
                        p={1}
                        px={4}
                        pl={2}
                        rounded={'3xl'}
                        w={'fit'}
                    >
                        <Circle
                            bg={status?.circleColor}
                            className="size-2 mr-1"
                        />
                        <Text ml={'5px'} className=" capitalize" color={status?.color} children={row.getValue('status')} />
                    </Flex>)
            }
        },
        {
            accessorKey: 'date',
            header: 'Date',
            cell: ({ row }) => row.getValue('date'),
        }

    ]
}