import { Image, Text, Center, Box, Flex } from '@chakra-ui/react';
import { LuArrowRight } from 'react-icons/lu';
import type { Applicant } from '@/utils/model';
import type { ColumnDef } from '@tanstack/react-table';
import { users } from '@/utils/data';
import { SideDrawer } from '@/components/ui/drawer';
import { DrawerItem } from './drawer-item';

export const useColumns = (): ColumnDef<Applicant, unknown>[] => {

    return [
        {
            accessorKey: 'name',
            header: 'Applicant Name',
            cell: ({ row }) => {
                const applicant = row.original;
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
            accessorKey: 'interviewers',
            header: 'Interviewers',
            cell: () => {
                const displayUsers = users?.slice(0, 5) || [];
                const extraCount = (users?.length || 0) - 5;
                return (
                    users && (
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
                    ))

            },
        },
        {
            accessorKey: 'role',
            header: 'Role',
            cell: ({ row }) => {
                const applicant = row.original;
                return (

                    <Text
                        maxW={'163px'}
                        overflow='hidden'
                        textOverflow='ellipsis'
                        whiteSpace='nowrap'
                        color={'dark.700'}
                    >
                        {applicant.role}
                    </Text>
                )
            },
        },
        {
            accessorKey: 'comments',
            header: 'Comments',
            cell: ({ row }) => {
                const applicant = row.original;
                return (applicant.comments)
            },
        },
        {
            accessorKey: 'sum',
            header: 'Sum',
            cell: ({ row }) => {
                const applicant = row.original;
                return (applicant.sum)
            },
        },
        {
            accessorKey: 'rating',
            header: 'Overall Rating',
            cell: ({ row }) => {
                const applicant = row.original;
                return (applicant.rating)
            },
        },
        {
            accessorKey: 'id',
            header: '',
            cell: ({ row }) => {
                const applicant = row.original
                return (
                    <SideDrawer trigger={<LuArrowRight
                        cursor="pointer"
                        size="15px"
                    />} component={<DrawerItem row={applicant} />} />

                )
            }
        },
    ];
};
