import { useNavigate, Link } from "react-router";
import { Box, Checkbox, Field, Fieldset, Flex, Heading, HStack, Image, Input, Text, VStack } from "@chakra-ui/react";
import { Button } from "@/components/ui/button";
import { PasswordInput } from "@/components/ui/password-input";

import heroImage from "@/assets/images/login-image.png";
import logo from "@/assets/images/logo.svg";
import patternBg from "@/assets/bgs/auth-bg.png";

const Login = () => {
  const navigate = useNavigate();
  return (
    <Flex className="relative" align="center">
      <Image src={heroImage} alt="login image" w="50%" h="100vh"/>
      <Box w="50vw" bg="white">
        <Box bgImage={`url(${patternBg})`} bgRepeat="no-repeat" w="768px" h="500px" position="absolute" top={0} right={0}/>
          <Flex justifyContent="center" alignItems="center">
            <Box w={"360px"} h="full">
              <VStack mb={6}>
                <Image src={logo} />
                <Heading>Welcome Back</Heading>
                <Text color={"gray.700"}>Welcome back! Please enter your details.</Text>
              </VStack>

              <Fieldset.Root>
                <Fieldset.Content>
                  <Field.Root mb={0}>
                    <Field.Label>Email</Field.Label>
                    <Input
                      type="email"
                      border={"1px solid #D0D5DD"}
                      rounded={"8px"}
                      shadow={"xs"}
                      _active={{
                        border: "",
                      }}
                      placeholder="Enter your email"
                    />
                  </Field.Root>

                  <Field.Root>
                    <Field.Label>Password</Field.Label>
                    <PasswordInput border={"1px solid #D0D5DD"} rounded={"8px"} placeholder="••••••••" shadow={"xs"} />
                  </Field.Root>

                  <HStack my={"10px"} justify="space-between">
                    <Checkbox.Root colorPalette={"purple"}>
                      <Checkbox.HiddenInput />
                      <Checkbox.Control w={"16px"} h={"16px"} rounded={"4px"} />
                      <Checkbox.Label color={"gray.700"}>Remember for 30 days</Checkbox.Label>
                    </Checkbox.Root>

                    <Link
                      to="/auth/forgot-password"
                      style={{ fontSize: "14px", color: "#6941C6", fontWeight: "bold", textDecoration: "none" }}
                      onMouseEnter={(e) => (e.currentTarget.style.textDecoration = "underline")}
                      onMouseLeave={(e) => (e.currentTarget.style.textDecoration = "none")}
                    >
                      Forgot Password
                    </Link>
                  </HStack>
                  <Button fullWidth={true} onClick={() => navigate("/admin/dashboard")} children={"Sign in"} />
                </Fieldset.Content>
              </Fieldset.Root>
            </Box>
          </Flex>
      </Box>
    </Flex>
  );
};

export default Login;