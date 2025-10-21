import { SettingsCards } from '@/components/common/cards/settings-cards';
import { PageTitle } from '@/components/common/page-title';
import { Button, MoreButton } from '@/components/ui/button';
import { Divider } from '@/components/ui/divider';
import { SearchInput } from '@/components/ui/search-input';
import { recruiters } from '@/utils/data';
import { Box, Flex, HStack, IconButton, Input, Text, InputGroup } from '@chakra-ui/react';
import { useState } from 'react';
import { BsPlus } from 'react-icons/bs';
import { NewRecruiter } from './new-recruiter';
import { Drawers } from '@/components/ui/drawer';
import { RHFInput } from '@/components/ui/rhf-fields';
import { OrganizationalDetailsFormData } from '@/schemas';
import { useForm } from 'react-hook-form';
import { FiEdit } from 'react-icons/fi';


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
              <Button icon={<BsPlus />} iconColor='white' variant='primary' onClick={() => { setOpenDrawer(1) }}>
                Add Recruiters
              </Button>
            </HStack>
          </Flex>

          <SettingsCards staffs={recruiters} /> :

        </Box> :
        <OrganizationalDetails readOnly />
      }
      <Drawers component={<NewRecruiter />} isOpen={openDrawer !== null} onclose={handleCloseDrawer} />

    </>
  );
};

export default Settings;
interface OrganizationalDetailsProps {
  readOnly?: boolean;
}

const OrganizationalDetails: React.FC<OrganizationalDetailsProps> = () => {
  const [readOnly, setReadOnly] = useState(true)
  const { control, register } = useForm<OrganizationalDetailsFormData>()
  const details = {
    organizationName: 'UACN PLC',
    organizationAddress: 'UAC House Marina',
    email: 'contact@uacnplc.com',
    postalCode: '123456',
    website: 'www.uacnplc.com'
  }
  return (
    <form>
      <HStack>
        <RHFInput control={control} name='organizationName' label='Organization Name' readOnly={readOnly} value={details.organizationName} width={'60%'} />
        <Button variant='outline' fullWidth icon={<FiEdit />} onClick={() => setReadOnly(false)} >Edit Details</Button>
      </HStack>
      <Divider />
      <RHFInput control={control} name='organizationAddress' label='Organization Address' readOnly={readOnly} value={details.organizationAddress} width={'60%'} />
      <Divider />
      <RHFInput control={control} name='organizationEmail' label='Organization Email' readOnly={readOnly} value={details.email} width={'60%'} />
      <Divider />
      <RHFInput control={control} name='postalCode' label='Postal Code' readOnly={readOnly} value={details.postalCode} width={'60%'} />
      <Divider />
      <HStack>
        <Text className="font-semibold text-[#101828] text-sm">Website</Text>
        <InputGroup color={'#475467'}
          bg={'#F9FAFB'}
          p={3}
          w={'60%'}
          border={'1px solid #D0D5DD'}
          rounded={'8px'} startAddon="https://"
          startAddonProps={{
            bg: 'transparent',
            color: 'gray.400',
            px: 3,
            borderRight: '1px solid',
            borderColor: 'gray.300',
            fontWeight: 'medium',
            fontSize: 'sm',
          }}
          className='border border-color[#D0D5DD] rounded-[8px] shadow-sm h-[3rem] w-[245px]'
        >
          <Input
            {...register('organizationWebsite')}
            fontSize={"14px"} readOnly={readOnly} value={details.website} className='ml-2' focusRing='none' />
        </InputGroup>
      </HStack>
      <Divider />

    </form>
  )
}