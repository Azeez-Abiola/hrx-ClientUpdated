import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Box, Flex, HStack, IconButton, Image, Menu, Portal } from '@chakra-ui/react';
import { Button } from '@/components/ui/button';
import { Avatar } from '@/components/ui/avatar';
import { showInfoToast, showSuccessToast } from '@/components/ui/toast';
import { FiBell, FiSearch } from 'react-icons/fi';
import { TbSettings } from 'react-icons/tb';
import { IoChevronDown } from 'react-icons/io5';
import { FaRegClock } from 'react-icons/fa6';
import logoDark from '@/assets/images/logo-dark.png';
import logoLight from '@/assets/images/logo-light.png';
import useAuthStore, { isAdmin } from '@/store/auth';
import { handleLogout } from '@/services/auth';
import { isUserRoute } from '@/utils/lib';

type NavLink = {
  label: string;
  url: string;
  hasDropdown?: boolean;
};

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (url: string): boolean => location.pathname.includes(url);

  const { user } = useAuthStore();

  const handleLogoClick = () => {
    navigate(isUserRoute ? '/user/dashboard' : '/admin/dashboard');
  };

  const initials = `${user?.firstName || ''} ${user?.lastName || ''}`.toUpperCase();

  const iconButtons = [
    { icon: FiSearch, onClick: () => showInfoToast('Search clicked') },
    { icon: TbSettings, onClick: () => navigate('/profile-settings') },
    { icon: FiBell, onClick: () => showInfoToast('Notifications clicked') },
  ];

  return (
    <Box bg={isUserRoute ? '#0C111D' : 'white'} position='relative'>
      <Flex justify='space-between' pt={8} pb={4} px={10}>
        <HStack>
          <Image src={isUserRoute ? logoLight : logoDark} alt='logo' onClick={handleLogoClick} cursor='pointer' />
          <HStack gap={8}>
            {(isUserRoute ? userNavLinks : adminNavLinks).map(({ url, label, hasDropdown = false }) => (
              <Link
                key={url}
                to={url}
                style={{
                  color: isUserRoute ? 'white' : isActive(url) ? 'white' : '#344054',
                  padding: isActive(url) ? '0.4rem 0.6rem' : '0.3rem',
                  background: isActive(url)
                    ? 'linear-gradient(to right, #406771, #B35661, #B34417, #8A29E7, #CCA2F5)'
                    : 'transparent',
                  transition: 'all 0.5s ease',
                }}
                className='flex items-center gap-2 rounded-[6px] font-[600]'
              >
                {label}
                {hasDropdown && <IoChevronDown />}
              </Link>
            ))}
          </HStack>
        </HStack>

        <HStack color='gray.500' gap={6}>
          {iconButtons.map(({ icon: Icon, onClick }, index) => (
            <IconButton className={isUserRoute ? 'bg-[#182230] rounded-[6px]' : 'bg-transparent'} key={index}>
              <Icon size={20} cursor='pointer' color={isUserRoute ? 'white' : '#667085'} onClick={onClick} />
            </IconButton>
          ))}

          <Button variant={isUserRoute ? 'darkGhost' : 'ghost'} icon={<FaRegClock />} iconPosition='right' onClick={() => showSuccessToast('clocked in!')}>
            Clock ins
          </Button>

          <Menu.Root unmountOnExit lazyMount>
            <Menu.Trigger asChild>
              <Button variant='plain'>
                <Avatar name={initials} src='/images/anthony.png' />
              </Button>
            </Menu.Trigger>
            <Portal>
              <Menu.Positioner>
                <Menu.Content className='bg-white'>
                  <Menu.Item
                    value='logout'
                    className='text-dark font-medium'
                    onClick={() => handleLogout(navigate)}
                  >
                    Logout
                  </Menu.Item>
                </Menu.Content>
              </Menu.Positioner>
            </Portal>
          </Menu.Root>
        </HStack>
      </Flex>

      <Box
        height='2px'
        w='full'
        bg='linear-gradient(to right, #406771, #B35661, #B34417, #8A29E7, #CCA2F5)'
      />
    </Box>
  )
};

const adminNavLinks: NavLink[] = [
  { label: 'Applications', url: '/admin/applications' },
  { label: 'Employee DB', url: '/admin/employees' },
  { label: 'Performance', url: '/admin/performance' },
  { label: 'Leave', url: '/admin/leave' },
  { label: 'Exits', url: '/admin/exits' },
  { label: 'Reports', url: '/admin/reports' },
];

const userNavLinks: NavLink[] = [
  { label: 'My HR', url: '/user/my-hr', hasDropdown: true },
  { label: 'Performance', url: '/user/performance', hasDropdown: true },
  { label: 'Learning & Growth', url: '/user/learning-and-growth' },
  { label: 'Documents', url: '/user/documents', hasDropdown: true },
  { label: 'Company', url: '/user/company', hasDropdown: true },
]

export default Navbar;