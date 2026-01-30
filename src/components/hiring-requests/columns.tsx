import { Image, Text, HStack, Checkbox, Center, Box, Flex } from '@chakra-ui/react';
import FileType from '/icons/pdf.png';
import { LuArrowRight } from 'react-icons/lu';
import type { Applicant } from '@/utils/model';
import type { ColumnDef } from '@tanstack/react-table';
import { SideDrawer } from '../ui/drawer';
import { CaseStudyDrawer } from '@/pages/admin/applications/case-study/drawer-form';

export const useColumns = (): ColumnDef<Applicant, unknown>[] => {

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
      accessorKey: 'email',
      header: 'Applicant Email',
      cell: (row: any) => row.getValue('email'),
    },
    {
      accessorKey: 'role',
      header: 'Role',
      cell: (row: any) => (
        <Text
          maxW={'163px'}
          overflow='hidden'
          textOverflow='ellipsis'
          whiteSpace='nowrap'
          color={'dark.700'}
        >
          {row.getValue('role')}
        </Text>
      ),
    },
    {
      accessorKey: 'recruiter',
      header: 'Recruiter',
      cell: (row: any) => row.getValue('recruiter'),
    },
    {
      accessorKey: 'duration',
      header: 'Duration',
      cell: (row: any) => row.getValue('duration'),
    },
    {
      accessorKey: 'dueDate',
      header: 'Due Date & Time',
      cell: (row: any) => row.getValue('dueDate'),
    },
    {
      accessorKey: 'caseStudy',
      header: 'Case Study',
      cell: (row: any) => (
        <HStack bg={'#EAECF0'} px={'12px'} py={'4px'} rounded={'16px'} gap={2}>
          <Image src={FileType} boxSize='20px' />
          <Text fontSize={'12px'}>{row.getValue('caseStudy')}</Text>
        </HStack>
      ),
    },
    {
      accessorKey: 'id',
      header: '',
      cell: ({ row }) => {
        const applicant = row.original
        return (
          <SideDrawer
            component={<CaseStudyDrawer row={applicant} />}
            trigger={<LuArrowRight
              cursor="pointer"
              size="15px"
            />}
          />
        )
      }
    },
  ];
};
