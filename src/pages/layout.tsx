import { Outlet, useLocation } from "react-router";
import { useEffect } from "react";
import AdminNavbar from "@/components/common/nav/admin/main-navbar";
import { Box } from "@chakra-ui/react";
import { Footer } from "@/components/common/footer";

function Layout() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return (
    <Box>
      <AdminNavbar />
      <Box bg="#FCFCFD">
        <Outlet />
      </Box>
      <Footer />
    </Box>
  )
}

export default Layout;