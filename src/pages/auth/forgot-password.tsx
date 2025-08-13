import { useNavigate } from "react-router";
import { Flex, Image, Box, Heading, VStack, Text, Field, Input, Stack } from "@chakra-ui/react";
import { Button } from "@/components/ui/button";

import heroImage from "@/assets/images/login-image.png";
import patternBg from "@/assets/bgs/auth-bg.png";
import logo from "@/assets/images/logo.svg";

const ForgotPassword = () => {
  const navigate = useNavigate();
  return (
    <Flex className="relative" align="center">
      <Image src={heroImage} alt="login image" w="50%" h="100vh" />
      <Box w="50vw" bg="white">
        <Box
          bgImage={`url(${patternBg})`}
          bgRepeat="no-repeat"
          w="768px"
          h="500px"
          position="absolute"
          top={0}
          right={0}
        />
        <Flex justifyContent="center" alignItems="center">
          <Box w={"360px"} h="full">
            <VStack mb={4}>
              <Image src={logo} />
              <Heading>Reset Password</Heading>
              <Text color={"gray.700"}>Enter your email to reset your password</Text>
            </VStack>

            <Stack gap={4}>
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

              <Button variant="primary" fullWidth onClick={() => navigate("/admin/dashboard")} children={"Submit"} />
            </Stack>
          </Box>
        </Flex>
      </Box>
    </Flex>
  );
};

export default ForgotPassword;