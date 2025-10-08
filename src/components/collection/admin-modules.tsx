import { useNavigate } from 'react-router-dom';
import { Box, Flex, Stack, Image, Text } from '@chakra-ui/react';
import { PageTitle } from '../common/page-title';

const AdminModules = () => {
  const navigate = useNavigate();

  return (
    <Box border='2px solid #EAECF0' bg='white' p={6} rounded='xl'>
      <PageTitle
        fontSize='24px'
        title='Modules'
        subText='Seamlessly manage the entire system by going through each.'
      />

      <Flex wrap='wrap' gap={5} justify='center' mt={4}>
        {modules.map((module, index) => (
          <Box
            key={index}
            as='button'
            cursor='pointer'
            border='1px solid #EAECF0'
            pl={4}
            w='395px'
            h='152px'
            position='relative'
            rounded='md'
            onClick={() => navigate(`/admin${module.url}`)}
          >
            <Stack align='start'>
              <Image src={module.icon} alt={module.icon} w='40px' />
              <Text fontSize='md' fontWeight='semibold' color='#101828'>
                {module.title}
              </Text>
              <Text fontSize='xs' color='#808080' fontWeight='light'>
                {module.subText}
              </Text>
            </Stack>
            <Image src={module.bg} position='absolute' bottom={0} right={0} />
          </Box>
        ))}
      </Flex>
    </Box>
  );
};

const modules = [
  {
    icon: '/icons/ats-module.svg',
    title: 'Application Management System',
    subText: 'Innovation through access',
    bg: '/bgs/ats.png',
    url: '/applications',
  },
  {
    icon: '/icons/employee-module.svg',
    title: 'Employee Database',
    subText: 'Innovation through access',
    bg: '/bgs/employees.png',
    url: '/employees',
  },
  {
    icon: '/icons/performance-module.svg',
    title: 'Performance Management',
    subText: 'Innovation through access',
    bg: '/bgs/performance.png',
    url: '/performance',
  },
  {
    icon: '/icons/leave-module.svg',
    title: 'Leave Management',
    subText: 'Innovation through access',
    bg: '/bgs/leave.png',
    url: '/leave',
  },
  {
    icon: '/icons/performance-module.svg',
    title: 'Exit Management',
    subText: 'Innovation through access',
    bg: '/bgs/exit.png',
    url: '/exits',
  },
  {
    icon: '/icons/reports-module.svg',
    title: 'Reports & Analysis',
    subText: 'Innovation through access',
    bg: '/bgs/reports.png',
    url: '/reports',
  },
];

export default AdminModules;
