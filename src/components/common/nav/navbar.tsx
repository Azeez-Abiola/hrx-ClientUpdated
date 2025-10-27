import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Box, Flex, HStack, Image, Menu, Portal } from '@chakra-ui/react';
import { FiBell, FiSearch } from 'react-icons/fi';
import { TbSettings } from 'react-icons/tb';
import logo from '@/assets/images/logo.png';
import { Button } from '@/components/ui/button';
import { FaRegClock } from 'react-icons/fa6';
import useAuthStore, { isAdmin } from '@/store/auth';
import { UseAvatar } from '@/components/ui/avatar';
import { showInfoToast, showSuccessToast } from '@/components/ui/toast';
import Swal from "sweetalert2";

const AdminNavbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const { user, logoutUser } = useAuthStore();

  const handleLogoClick = () => {
    navigate(isAdmin() ? '/admin/dashboard' : '/user/dashboard');
  };

  const handleLogout = () => {
    Swal.fire({
      icon: 'question',
      text: 'Are you sure you want to log out?',
      showCancelButton: true,
      showConfirmButton: true,
      confirmButtonText: 'Yes, log out',
      cancelButtonText: 'Stay logged in',
      customClass: {
        confirmButton: 'gradient-button',
        cancelButton: 'swal-cancel'
      }
    }).then((result) => {
      if (result.isConfirmed) {
        logoutUser();
        navigate("/auth/login");
      }
    })
  };

  const initials = `${user?.firstName?.[0] || ''} ${user?.lastName?.[0] || ''}`.toUpperCase();

  const iconButtons = [
    { icon: FiSearch, onClick: () => showInfoToast('Search clicked') },
    { icon: TbSettings, onClick: () => navigate('/profile-settings') },
    { icon: FiBell, onClick: () => showInfoToast('Notifications clicked') },
  ];

  return (
    <Box bg={isAdmin() ? 'white' : '#475467'} position='relative'>
      <Flex justify='space-between' pt={8} pb={4} px={10}>
        <HStack>
          <Image src={logo} alt='logo' onClick={handleLogoClick} cursor='pointer' />
          <HStack gap={8}>
            {navLinks.map((link) => (
              <Link
                key={link.url}
                to={link.url}
                style={{
                  fontWeight: '600',
                  color: location.pathname.includes(link.url) ? 'white' : '#344054',
                  padding: location.pathname.includes(link.url) ? '0.4rem 0.6rem' : '0.3rem',
                  borderRadius: '6px',
                  background: location.pathname.includes(link.url)
                    ? 'linear-gradient(to right, #406771, #B35661, #B34417, #8A29E7, #CCA2F5)'
                    : 'transparent',
                  transition: 'all 0.5s ease',
                }}
              >
                {link.label}
              </Link>
            ))}
          </HStack>
        </HStack>

        <HStack color='gray.500' gap={6}>
          {iconButtons.map(({ icon: Icon, onClick }, index) => (
            <Icon key={index} size={20} cursor='pointer' color='#667085' onClick={onClick} />
          ))}
          <Button variant='ghost' icon={<FaRegClock />} iconPosition='right' onClick={() => showSuccessToast('clocked in!')}>
            Clock in
          </Button>

          <Menu.Root unmountOnExit lazyMount>
            <Menu.Trigger asChild>
              <Button>
                <UseAvatar initials={initials} src='/images/anthony.png' />
              </Button>
            </Menu.Trigger>
            <Portal>
              <Menu.Positioner>
                <Menu.Content className='bg-white'>
                  <Menu.Item value='logout' className='text-dark font-medium' onClick={handleLogout}>Logout</Menu.Item>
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

const navLinks = [
  { label: 'Applications', url: '/admin/applications' },
  { label: 'Employee DB', url: '/admin/employees' },
  { label: 'Performance', url: '/admin/performance' },
  { label: 'Leave', url: '/admin/leave' },
  { label: 'Exits', url: '/admin/exits' },
  { label: 'Reports', url: '/admin/reports' },
];

export default AdminNavbar;