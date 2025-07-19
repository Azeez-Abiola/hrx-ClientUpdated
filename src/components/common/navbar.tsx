import { Flex, HStack } from '@chakra-ui/react';
import logo from '@/assets/images/logo.png'
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <>
      <Flex>
        <img src={logo} alt='logo'/>
        <HStack>
          {navLinks.map((link) => (
            <Link key={link.url} to={link.url}>{link.label}</Link>
          ))}
        </HStack>
      </Flex>
    </>
  )
};

const navLinks = [
  { label: 'Applications', url: '/admin/job-applications' },
  { label: 'Employee DB', url: '/admin/employees' },
  { label: 'Performance', url: '/admin/performance' },
  { label: 'Leave', url: '/admin/leave' },
  { label: 'Exits', url: '/admin/exits' },
  { label: 'Reports', url: '/admin/reports' },
]

export default Navbar;