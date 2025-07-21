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
    <>
      <Navbar />
      <Box px={12} py={6}>
        <Outlet />
      </Box>
      <Footer />
    </>
  );
}

export default Layout;