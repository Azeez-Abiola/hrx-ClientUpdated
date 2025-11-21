import { Box, Button, Center, Checkbox, Flex, Image, Text } from "@chakra-ui/react"
import FileType from '/icons/pdf.png';
import { ColumnDef } from "@tanstack/react-table";
import { FileTypes } from "@/utils/model";

export const useColumns = (): ColumnDef<FileTypes, unknown>[] => {
    return [
        {
            accessorKey: 'Select',
            header: () => (
                <Checkbox.Root colorPalette={'purple'} border={'1px solid #D0D5DD'} rounded={'6px'} >
                    <Checkbox.HiddenInput />
                    <Checkbox.Control>
                        <Checkbox.Indicator />
                    </Checkbox.Control>
                </Checkbox.Root>
            ),
            cell: () => (
                <Checkbox.Root colorPalette={'purple'} border={'1px solid #D0D5DD'} rounded={'6px'} >
                    <Checkbox.HiddenInput />
                    <Checkbox.Control>
                        <Checkbox.Indicator />
                    </Checkbox.Control>
                </Checkbox.Root>
            ),
        },
        {
            accessorKey: 'name',
            header: 'File name',
            cell: ({ row }) => {
                const file = row.original;
                return (
                    <Flex w={'482px'}>
                        <Center mr={3}>
                            <Image boxSize='40px' src={FileType} />
                        </Center>
                        <Box>
                            <Text fontSize={'14px'} color={'#101828'} fontWeight='medium'>
                                {file.name}
                            </Text>
                            <Text fontSize='sm' color='gray.500'>
                                {file.size}
                            </Text>
                        </Box>
                    </Flex>
                );
            }
        },
        {
            accessorKey: 'size',
            header: 'File size',
            cell: ({ row }) => row.getValue('size'),
        },
        {
            accessorKey: 'dateCreated',
            header: 'Date Created',
            cell: ({ row }) => row.getValue('dateCreated'),
        },
        {
            accessorKey: 'lastUpdated',
            header: 'Last Updated',
            cell: ({ row }) => row.getValue('lastUpdated'),
        },
        {
            accessorKey: 'createdBy',
            header: 'Created By',
            cell: ({ row }) => {
                const creator = row.original.createdBy;
                console.log(creator);
                return (
                    <Flex w={'fit'}>
                        <Center mr={2}>
                            <Image boxSize='32px' src={creator.image} />
                        </Center>
                        <Box>
                            <Text color={'#101828'} fontWeight='normal'>
                                {creator.name}
                            </Text>
                            <Text fontSize='normal' color='gray.500'>
                                {creator.email}
                            </Text>
                        </Box>
                    </Flex>)
            }
        },
        {
            accessorKey: 'Delete',
            header: '',
            cell: () => (
                <>
                    <Button className="hover:underline" fontWeight={'semibold'}>Delete</Button>
                    <Button ml={3} className="hover:underline" fontWeight={'semibold'} color={'#6941C6'}>Edit</Button>
                </>

            ),
        }
    ]
}