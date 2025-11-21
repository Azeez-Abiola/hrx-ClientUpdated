import { PageTitle } from '@/components/common/page-title';
import { Box, Flex, HStack, IconButton } from '@chakra-ui/react';
import { Button, MoreButton } from '@/components/ui/button';
import { BsPlus } from 'react-icons/bs';
import { FileUploadInput } from '@/components/ui/file-upload';
import { SearchInput } from '@/components/ui/search-input';
import { LuListFilter } from 'react-icons/lu';
import { DataTable } from '@/components/ui/data-table';
import { useColumns } from './columns';
import { file } from '@/utils/data';
import { Link } from 'react-router-dom';

const Documents = () => {
  const columns = useColumns();
  return (
    <>
      <HStack justifyContent={'space-between'}>
        <PageTitle title='Documents' subText='Upload, Create or add new document to organization' />
        <Link to={'/admin/applications/documents/new'}><Button icon={<BsPlus />} variant='primary'>Create Document</Button></Link>
      </HStack>
      <Flex direction={'column'} w={'full'} justify={'center'} mt={6}>
        <FileUploadInput h={'126px'} w={'full'} />
      </Flex>
      <Box bg="white" mt={4} border="1px solid #EAECF0" rounded="16px" px={0} py={4}>
        <HStack px={6} py={5} borderBottom={'1px solid #EAECF0'} justifyContent={'space-between'}>
          <PageTitle fontSize={'18px'} title='Created Documents' subText='Files and assets that have been attached to this project.' />
          <MoreButton bg={'transparent'} />
        </HStack>
        <HStack mt={3} justifyContent={'space-between'} px={6}>
          <Flex>
            <IconButton rounded={'lg'} border={'1px solid #D0D5DD'} fontSize={'14px'} roundedRight={'none'} bg={'#F9FAFB'} p={'8px 16px'} fontWeight={'medium'}>View all</IconButton>
            <IconButton border={'1px solid #D0D5DD'} fontSize={'14px'} rounded={'none'} bg={'white'} p={'8px 16px'} fontWeight={'medium'}>Your files</IconButton>
            <IconButton rounded={'lg'} border={'1px solid #D0D5DD'} fontSize={'14px'} roundedLeft={'none'} bg={'white'} p={'8px 16px'} fontWeight={'medium'}>Shared files</IconButton>
          </Flex>
          <Flex>
            <SearchInput />
            <Button className='bg-white ml-3' icon={<LuListFilter />} variant='ghost' children='Filters' />
          </Flex>
        </HStack>
        <Box px={6}>
          <DataTable columns={columns} data={file} />
        </Box>
      </Box>

    </>
  );
};

export default Documents;