import { Flex, HStack, Image, Text } from "@chakra-ui/react"
import { ColumnDef } from "@tanstack/react-table"
import PdfFileIcon from '@/assets/images/pdf-file-icon.png'
import { BiCheck } from "react-icons/bi";

export const useColumns = (): ColumnDef<any, unknown>[] => {
    const statuses = [
        { status: 'p', color: 'red.500' },
        { status: 'paid', color: '#067647', bg: '#ECFDF3', iconColor: '#17B26A', border: '#ABEFC6' },
        { status: 'pending', color: 'yellow.500', },
    ];
    return [
        {
            accessorKey: 'name',
            header: 'Invoice',
            cell: ({ row }) => (
                <HStack>
                    <Image className="size-9" src={PdfFileIcon} alt="" />
                    <Text fontSize={'14px'}>{row.getValue('name')} </Text>
                </HStack>)
        },
        {
            accessorKey: 'description',
            header: 'Description',
            cell: ({ row }) => row.getValue('description')
        },
        {
            accessorKey: 'billingDate',
            header: 'Billing Date',
            cell: ({ row }) => row.getValue('billingDate')
        },
        {
            accessorKey: 'status',
            header: 'Status',
            cell: ({ row }) => {
                const status = statuses.find((status) => status.status === row.getValue('status'))
                return (
                    <Flex
                        alignItems={'center'}
                        fontSize={'14px'}
                        fontWeight={'semibold'}
                        bg={status?.bg}
                        border={`1px solid ${status?.border}`}
                        p={1}
                        px={4}
                        pl={2}
                        rounded={'3xl'}
                        w={'fit'}
                    >
                        <BiCheck
                            color={status?.iconColor}
                            size={16}
                        />
                        <Text ml={'5px'} className=" capitalize" color={status?.color} children={row.getValue('status')} />
                    </Flex>)
            }
        },
        {
            accessorKey: 'amount',
            header: 'Amount',
            cell: ({ row }) => row.getValue('amount')
        },
        {
            accessorKey: 'action',
            header: '',
            cell: () => (
                <>
                    <Text
                        children="Download"
                        cursor="pointer"
                        color={'#6941C6'}
                        fontWeight={'semibold'}
                        fontSize={'14px'}
                    />
                </>
            )
        }
    ]
}