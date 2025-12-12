import { Center, Flex, Grid, HStack, Image, Text } from '@chakra-ui/react';
import { TbPhone, TbMail } from 'react-icons/tb';
import type { Staff } from '@/utils/model';
import React from 'react';

interface StaffDetails {
  staffs: {
    items: Staff[];
  };
}

export const SettingsCard: React.FC<StaffDetails> = ({ staffs }) => {
  return (
    <Grid templateColumns={'repeat(3, 1fr)'} alignContent={'center'} justifyItems={'center'} mt={5} w={'100%'} maxWidth={'1440px'} gap={'10px'} >
      {staffs.items.map((staff) => {
        return <Flex
          direction={'column'}
          w={'100%'}
          p={'20px'}
          rounded={'12px'}
          borderColor={'#EAECF0'}
          borderWidth={'thin'}
        >
          <HStack>
            <Image className='size-[40px] rounded-full' src={staff.avatar} />
            <Text ml={2} fontSize={'18px'} fontWeight={'medium'}>
              {staff.label}
            </Text>
          </HStack>
          <HStack color={'dark.700'} mt={3}>
            <Center className='size-[28px] rounded-sm' borderColor={'#EAECF0'} borderWidth={'thin'}>
              <TbMail size={'14px'} />
            </Center>
            <Text fontSize={'14px'}>{staff.email}</Text>
          </HStack>
          <HStack color={'dark.700'} mt={1}>
            <Center className='size-[28px] rounded-sm' borderColor={'#EAECF0'} borderWidth={'thin'}>
              <TbPhone size={'14px'} />
            </Center>
            <Text fontSize={'14px'}>{staff.phone}</Text>
          </HStack>
        </Flex>

      })}
    </Grid>
  );
};
