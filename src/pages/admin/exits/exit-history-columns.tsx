import { Applicant, Employee } from "@/utils/model";
import { Box, Center, Flex, Image, Text } from "@chakra-ui/react";
import { ColumnDef } from "@tanstack/react-table";

export const useColumns = (): ColumnDef<Applicant | Employee, unknown>[] => {
    return [
        {
            accessorKey: 'name',
            header: 'Employee Name',
            cell: ({ row }) => {
                const employee = row.original;
                return (
                    <Flex>
                        <Center mr={2}>
                            <Image boxSize='40px' src={employee.image} />
                        </Center>
                        <Box>
                            <Text color={'#101828'} fontWeight='medium'>
                                {employee.name}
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
            accessorKey: 'email',
            header: 'Email Address',
            cell: ({ row }) => row.getValue('email'),
        },
        {
            accessorKey: 'phoneNumber',
            header: 'Phone Number',
            cell: ({ row }) => row.getValue('phoneNumber'),
        },
        {
            accessorKey: 'role',
            header: 'Role',
            cell: ({ row }) => row.getValue('role'),
        },
        {
            accessorKey: 'duration',
            header: 'Duration',
            cell: ({ row }) => row.getValue('duration'),
        },
        {
            accessorKey: 'joined',
            header: 'Joined On',
            cell: ({ row }) => row.getValue('joined'),
        },
        {
            accessorKey: 'exited',
            header: 'Exited On',
            cell: ({ row }) => row.getValue('exited'),
        }
    ]
}