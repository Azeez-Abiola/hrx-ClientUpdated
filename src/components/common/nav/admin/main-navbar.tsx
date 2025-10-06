import { Link, useLocation, useNavigate } from "react-router-dom";
import { Avatar, Box, Flex, HStack, Image } from "@chakra-ui/react";
import { FiBell, FiSearch } from "react-icons/fi";
import { TbSettings } from "react-icons/tb";
import logo from "@/assets/images/logo.png";
import { Button } from "@/components/ui/button";
import { FaRegClock } from "react-icons/fa6";

const AdminNavbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const handleLogoClick = () => {
    navigate("/admin/dashboard");
  }

  return (
    <Box bg="white">
      <Flex justify="space-between" pt={8} pb={4} px={10}>
        <HStack>
          <Image src={logo} alt="logo" onClick={handleLogoClick} cursor='pointer' />
          <HStack gap={8}>
            {navLinks.map((link) => (
              <Link
                key={link.url}
                to={link.url}
                style={{
                  fontWeight: "600",
                  color: location.pathname.includes(link.url)
                    ? "white"
                    : "#344054",
                  padding: location.pathname.includes(link.url)
                    ? "0.4rem 0.6rem"
                    : "0.3rem",
                  borderRadius: "6px",
                  background: location.pathname.includes(link.url)
                    ? "linear-gradient(to right, #406771, #B35661, #B34417, #8A29E7, #CCA2F5)"
                    : "transparent",
                  transition: "all 0.5s ease",
                }}
              >
                {link.label}
              </Link>
            ))}
          </HStack>
        </HStack>

        <HStack color="gray.500" gap={6}>
          <FiSearch size={20} cursor='pointer' color='#667085'/>
          <TbSettings size={20} cursor='pointer' color='#667085'/>
          <FiBell size={20} cursor='pointer' color='#667085'/>
          <Button variant="ghost" icon={<FaRegClock />} iconPosition="right">Clock in</Button>
          <Avatar.Root>
            <Avatar.Fallback name="Taiwo Famaks" />
            <Avatar.Image src="images/anthony.png" />
          </Avatar.Root>
        </HStack>
      </Flex>

      <Box
        height="2px"
        w='full'
        bg="linear-gradient(to right, #406771, #B35661, #B34417, #8A29E7, #CCA2F5)"
      />
    </Box>
  );
};

const navLinks = [
  { label: "Applications", url: "/admin/applications" },
  { label: "Employee DB", url: "/admin/employees" },
  { label: "Performance", url: "/admin/performance" },
  { label: "Leave", url: "/admin/leave" },
  { label: "Exits", url: "/admin/exits" },
  { label: "Reports", url: "/admin/reports" },
];

export default AdminNavbar;