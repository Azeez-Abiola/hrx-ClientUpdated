import { Outlet, useLocation } from "react-router";
import { useEffect } from "react";
import Navbar from "@/components/common/navbar";
import { Footer } from "@/components/common/footer";
import { Box } from "@chakra-ui/react";

function Layout() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return (
    <Box>
      <Navbar />
      <Box bg="#FCFCFD">
        <Outlet />
      </Box>
      <Footer />
    </Box>
  );
}

export default Layout;