import { SettingsCard } from '@/components/common/cards/settings-card';
import { PageTitle } from '@/components/common/page-title';
import { Button, MoreButton } from '@/components/ui/button';
import { Divider } from '@/components/ui/divider';
import { SearchInput } from '@/components/ui/search-input';
import { recruiters } from '@/utils/data';
import { Box, Flex, HStack, IconButton, Input, Text } from '@chakra-ui/react';
import { useState } from 'react';
import { FaPlus } from 'react-icons/fa6';
import { NewRecruiter } from './new-recruiter';
import { SideDrawer } from '@/components/ui/drawer';
import { RHFInput } from '@/components/ui/rhf-fields';
import { OrganizationalDetailsFormData } from '@/schemas';
import { useForm } from 'react-hook-form';
import { FiChevronsRight, FiEdit } from 'react-icons/fi';
import { InputGroup } from '@/components/ui/input-group';


const Settings = () => {
  const [Setting, toggleSettings] = useState(true);
  const [openDrawer, setOpenDrawer] = useState<number | null>(null);
  const handleCloseDrawer = () => {
    setOpenDrawer(null)
  }

  return (
    <>
      <Flex justify={'space-between'}>
        <PageTitle title='Settings' subText='Manage your team members and their account permissions here.' />
        <Flex>
          <IconButton rounded={'xl'} border={'1px solid #D0D5DD'} roundedRight={'none'} onClick={() => toggleSettings(true)} bg={Setting ? 'white' : '#EAECF0'} p={'8px 16px'} fontWeight={'medium'}>Recruiters</IconButton>
          <IconButton rounded={'xl'} border={'1px solid #D0D5DD'} roundedLeft={'none'} onClick={() => toggleSettings(false)} bg={!Setting ? 'white' : '#EAECF0'} p={'8px 16px'} fontWeight={'medium'}>Organizational Details</IconButton>
        </Flex>
      </Flex>
      <Divider />
      {Setting ?
        <Box bg='white' border='1px solid #EAECF0' rounded='16px' px={6} py={4}>
          <Flex justify={'space-between'}>
            <PageTitle title='Recruiters' fontSize='18px' subText='List of all requested applications sent in' />
            <HStack>
              <SearchInput />
              <MoreButton bg={'#F9FAFB'} />
              <Button icon={<FaPlus />} variant='primary' onClick={() => { setOpenDrawer(1) }}>
                Add Recruiters
              </Button>
            </HStack>
          </Flex>

          <SettingsCard staffs={recruiters} />
        </Box> :
        <OrganizationalDetails readOnly />
      }
      <SideDrawer component={<NewRecruiter />} isOpen={openDrawer !== null} onClose={handleCloseDrawer} />

    </>
  );
};

export default Settings;
interface OrganizationalDetailsProps {
  readOnly?: boolean;
}

export const DrawerForm: React.FC = () => {
  return (
    <>
      <OrganizationalDetails readOnly={false} />
    </>
  )
}

const OrganizationalDetails: React.FC<OrganizationalDetailsProps> = ({ readOnly }) => {
  const [openDrawer, setOpenDrawer] = useState<number | null>(null);
  const { control, register } = useForm<OrganizationalDetailsFormData>()
  const details = {
    organizationName: 'UACN PLC',
    organizationAddress: 'UAC House Marina',
    email: 'contact@uacnplc.com',
    postalCode: '123456',
    website: 'www.uacnplc.com'
  }
  const handleCloseDrawer = () => {
    setOpenDrawer(null)
  }
  return (
    <>
      {readOnly ? null :
        <>
          <Flex alignItems={'center'} justifyContent={'space-between'} w={'60%'}>
            <IconButton bg={'#F9FAFB'} variant='outline' size='sm' color={'#98A2B3'} ><FiChevronsRight color="#98A2B3" /> </IconButton>
            <Text font={'18px'} fontWeight={'medium'}> Edit organizational details</Text>
          </Flex >
          <Divider />
        </>
      }
      <form>
        <HStack w={'full'}>
          <RHFInput control={control} name='organizationName' labelWidth={'176px'} label='Organization Name' readOnly={readOnly} value={details.organizationName} width={'100%'} />
          {!readOnly ? null : <Button variant='outline' icon={<FiEdit />} onClick={() => setOpenDrawer(1)} >Edit Details</Button>}
        </HStack>
        <Divider />
        <RHFInput control={control} name='organizationAddress' labelWidth={'176px'} label='Address' readOnly={readOnly} value={details.organizationAddress} width={'60%'} />
        <Divider />
        <RHFInput control={control} name='organizationEmail' labelWidth={'176px'} label='Email' readOnly={readOnly} value={details.email} width={'60%'} />
        <Divider />
        <RHFInput control={control} name='postalCode' labelWidth={'176px'} label='Postal Code' readOnly={readOnly} value={details.postalCode} width={'60%'} />
        <Divider />
        <HStack>
          <Text w={'176px'} className="font-semibold text-[#101828] text-sm">Website</Text>
          <InputGroup color={'#475467'}
            bg={'#F9FAFB'}
            p={3}
            w={'60%'}
            border={'1px solid #D0D5DD'}
            rounded={'8px'} startElement="https://"
            startElementProps={{
              bg: 'transparent',
              color: 'gray.400',
              px: 3,
              borderRight: '1px solid',
              borderColor: 'gray.300',
              fontWeight: 'medium',
              fontSize: 'sm',
            }}
            borderColor='#D0D5DD'
            className='border rounded-[8px] shadow-sm h-[3rem] w-[245px]'
          >
            <Input
              {...register('organizationWebsite')}
              fontSize={"14px"} readOnly={readOnly} value={details.website} className='ml-2' focusRing='none' />
          </InputGroup>
        </HStack>
        <Divider />
        <SideDrawer component={<DrawerForm />} isOpen={openDrawer !== null} onClose={handleCloseDrawer} />
      </form>
    </>
  )
}