import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import AdminNavbar from '@/components/common/nav/admin/main-navbar';
import Applications from './admin/applications';
import { Box } from '@chakra-ui/react';
import { Footer } from '@/components/common/footer';

function Layout() {
  const { pathname } = useLocation();
  const isAts = pathname.includes('/admin/applications');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return (
    <Box>
      <AdminNavbar />
      {isAts && <Applications />}
      <Box bg='#FCFCFD'>
        <Box maxW='1440px' margin='auto' py={6} px={6}>
          <Outlet />
        </Box>
        <Footer />
      </Box>
    </Box>
  );
}

export default Layout;
