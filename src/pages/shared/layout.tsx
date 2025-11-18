import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import Navbar from '@/components/common/nav/navbar';
import { Box } from '@chakra-ui/react';
import Footer from '@/components/common/footer';
import Applications from '../admin/applications';
import useUserStore from '@/store/users';
import { useFromLogin } from '@/hooks/useFromRoute';
import Performance from '../user/performance';
import Employees from '../admin/employees';

function Layout() {
  const { pathname } = useLocation();
  const isAts = pathname.includes('/admin/applications');
  const isEmployeesDb = pathname.includes('/admin/employees')
  const isUserPerformance = pathname.includes('/user/performance');
  const isUserProfile = pathname.includes('/profile-settings');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  const { loading } = useUserStore();
  const fromLogin = useFromLogin()

  const hideChrome = loading && fromLogin;

  return (
    <Box>
      {!hideChrome && <Navbar />}
      {!hideChrome && isAts && <Applications />}
      {!hideChrome && isUserPerformance && <Performance />}
      {!hideChrome && isEmployeesDb && <Employees />}
      <Box bg={(isUserPerformance || isUserProfile) ? 'white' : '#FCFCFD'}>
        <Box maxW='1440px' margin='auto' py={6} px={6}>
          <Outlet />
        </Box>
        {!hideChrome && <Footer />}
      </Box>
    </Box>
  );
}

export default Layout;