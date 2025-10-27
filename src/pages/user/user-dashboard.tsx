import React from "react";
import { useNavigate } from "react-router-dom";
import { Box, HStack, Flex, Stack, Text } from "@chakra-ui/react"
import flexBg from '@/assets/bgs/performance-bg.png';
import useAuthStore from "@/store/auth";
import { UseAvatar } from "@/components/ui/avatar";
import { PageTitle } from "@/components/common/page-title";
import { Button } from "@/components/ui/button";
import { IoChevronForwardSharp } from "react-icons/io5";
import { Divider } from "@/components/ui/divider";

const UserDashboard = () => {
  const { user } = useAuthStore();
  const initials = `${user?.firstName?.[0] || ''} ${user?.lastName?.[0] || ''}`.toUpperCase();

  const navigate = useNavigate();

  const profile = [
    { label: 'Department', value: '1879 Tech Hub' },
    { label: 'Location', value: 'Lagos, Nigeria' },
    { label: 'Role', value: 'Product Designer' },
    { label: 'Line Manager', value: 'Jerry Uke' },
  ];

  return (
    <Box
      backgroundImage={`url(${flexBg})`}
      backgroundSize="cover"
      backgroundPosition="center"
      h='112px'
      rounded='8px'
    >
      <Flex justify='space-between' align='center' p={8}>
        <HStack>
          <UseAvatar src='/images/anthony.png' initials={initials} alt='user avatar' />
          <PageTitle title={`${user?.firstName} ${user?.lastName}`} subText={user?._id} titleColor='#FFFFFF' subTextColor='#FFFFFF' />
        </HStack>

        <Box bg='#FFFFFF1A' rounded='8px' p={3}>
          <HStack align='center'>
            {profile.map((p, i) => (
              <React.Fragment key={i}>
                <Stack>
                  <Text className='text-xs text-white'>{p.label}</Text>
                  <Text className='text-white font-medium'>{p.value}</Text>
                </Stack>
                {i < profile.length - 1 && (
                  <Divider orientation="vertical" height="40px" borderColor="white" mx={4} />
                )}
              </React.Fragment>
            ))}
          </HStack>
        </Box>

        <Button variant='outline' icon={<IoChevronForwardSharp />} iconPosition='right' onClick={() => navigate('/profile-settings')}>
          Edit Profile
        </Button>
      </Flex>
    </Box>
  )
};

export default UserDashboard;