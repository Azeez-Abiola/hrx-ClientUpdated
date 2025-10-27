import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import AdminNavbar from '@/components/common/nav/navbar';
import { Box } from '@chakra-ui/react';
import { Footer } from '@/components/common/footer';
import Applications from '../admin/applications';
import useUserStore from '@/store/users';
import { useFromLogin } from '@/hooks/useFromRoute';

function Layout() {
  const { pathname } = useLocation();
  const isAts = pathname.includes('/admin/applications');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  const { loading } = useUserStore();
  const fromLogin = useFromLogin()

  const hideChrome = loading && fromLogin;

  return (
    <Box>
      {!hideChrome && <AdminNavbar />}
      {!hideChrome && isAts && <Applications />}
      <Box bg='#FCFCFD'>
        <Box maxW='1440px' margin='auto' py={6} px={6}>
          <Outlet />
        </Box>
        {!hideChrome && <Footer />}
      </Box>
    </Box>
  );
}

export default Layout;