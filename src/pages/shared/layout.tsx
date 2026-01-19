import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import { Box } from '@chakra-ui/react';
import useUserStore from '@/store/users';
import { useFromLogin } from '@/hooks/useFromRoute';
import { isUserRoute } from '@/utils/lib';
import Navbar from '@/components/common/nav/navbar';
import Footer from '@/components/common/footer';
import Applications from '../admin/applications';
import Performance from '../user/performance';
import Employees from '../admin/employees';
import UserDocuments from '../user/documents';
import Company from '../user/company';
import MyHR from '../user/my-hr';

function Layout() {
  const { pathname } = useLocation();
  const isAts = pathname.includes('/admin/applications');
  const isEmployeesDb = pathname.includes('/admin/employees')
  const isUserPerformance = pathname.includes('/user/performance');
  const isUserDocuments = pathname.includes('/user/documents');
  const isUserMyHR = pathname.includes('/user/my-hr');
  const isUserCompany = pathname.includes('/user/company');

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
      {!hideChrome && isUserMyHR && <MyHR />}
      {!hideChrome && isUserDocuments && <UserDocuments />}
      {!hideChrome && isUserCompany && <Company />}
      <Box bg={isUserRoute ? 'white' : '#FCFCFD'}>
        <Box maxW='1440px' margin='auto' py={6} px={6}>
          <Outlet />
        </Box>
        {!hideChrome && <Footer />}
      </Box>
    </Box>
  );
}

export default Layout;