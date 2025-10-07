import type { Applicant } from "@/utils/model"
import { Box, Center, Flex, HStack, Image, Text } from "@chakra-ui/react"
import type { ColumnDef } from "@tanstack/react-table"
import FileType from "@/assets/images/file-type-icon.png"
import { LuArrowRight } from "react-icons/lu"

const statuses = [{ status: 'Withheld', color: 'red.500' }, { status: 'Selected', color: 'green.500' }, { status: 'Invited', color: 'yellow.500' }]

export const useColumns = (): ColumnDef<Applicant, unknown>[] => {
    return [
        {
            accessorKey: "name",
            header: "Applicant Name",
            cell: ({ row }) => {
                const applicant = row.original
                return (
                    <Flex>
                        <Center mr={2}>
                            <Image boxSize="40px" src={applicant.image} />
                        </Center>
                        <Box>
                            <Text color={"#101828"} fontWeight="medium">
                                {applicant.name}
                            </Text>
                            <Text fontSize="sm" color="gray.500">
                                ID- 0345
                            </Text>
                        </Box>
                    </Flex>
                )
            }

        },
        {
            accessorKey: 'email',
            header: 'Applicant Email',
            cell: ({ row }) => row.getValue('email')
        },
        {
            accessorKey: 'phoneNumber',
            header: 'Phone Number',
            cell: (row: any) => row.getValue('phoneNumber')
        },
        {
            accessorKey: 'gender',
            header: 'Gender',
            cell: (row: any) => row.getValue('gender')
        },
        {
            accessorKey: 'age',
            header: 'Age',
            cell: (row: any) => row.getValue('age')
        },
        {
            accessorKey: 'qualification',
            header: 'Qualification',
            cell: (row: any) => row.getValue('qualification')
        },
        {
            accessorKey: 'resume',
            header: 'Resume/CV',
            cell: (row: any) => (
                <HStack bg={"#EAECF0"} px={"5px"} w={'157px'} py={"6px"} rounded={"16px"} gap={2}>
                    <Image src={FileType} boxSize="20px" />
                    <Text color={'dark.700'} fontSize={"12px"}>{row.getValue('resume')}</Text>
                </HStack>
            ),
        },
        {
            accessorKey: 'status',
            header: 'Status',
            cell: (row: any) => (
                <Flex alignItems={"center"} fontSize={"14px"} fontWeight={"semibold"} color={
                    statuses.find((status) => status.status === row.getValue('status'))?.color
                }><Box bg={statuses.find((status) => status.status === row.getValue('status'))?.color} w={"8px"} h={"8px"} rounded={'full'} mr={"5px"} />{row.getValue('status')}</Flex>)
        },
        {
            accessorKey: "arrow",
            header: '',
            cell: () => <LuArrowRight size={"15px"} />,
        },
    ]
}