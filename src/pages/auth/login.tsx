import {
  Checkbox,
  Field,
  Fieldset,
  Flex,
  Image,
  Input,
  Link,
  Span,
  Text,
} from "@chakra-ui/react"
import heroImage from "@/assets/images/login-image.png"
import logo from "@/assets/images/logo.svg"
import { Button } from "@/components/ui/button"
import { useNavigate } from "react-router"

export const Login = () => {
  const navigate = useNavigate()
  return (
    <Flex className="absolute inset-0 z-20">
      <Image src={heroImage} w={"53.9%"} />
      <Flex
        direction={"column"}
        alignItems={"center"}
        justifyContent={"center"}
        bg={"white"}
        w={"100%"}
        h={"full"}
      >
        <Flex
          direction={"column"}
          alignItems={"center"}
          justifyContent={"center"}
          w={"360px"}
        >
          <Image src={logo} />
          <Span>
            <Text
              textAlign={"center"}
              fontWeight={"semibold"}
              fontSize={"30px"}
            >
              Welcome Back
            </Text>
            <Text
              color={"gray.700"}
              mb={"32px"}
              mt={"12px"}
              textAlign={"center"}
            >
              Welcome back! Please enter your details.
            </Text>
          </Span>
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
                <Input
                  type="password"
                  border={"1px solid #D0D5DD"}
                  rounded={"8px"}
                  placeholder="••••••••"
                  shadow={"xs"}
                />
              </Field.Root>
              <Flex my={"24px"} justifyContent={"space-between"}>
                <Checkbox.Root colorPalette={"purple"}>
                  <Checkbox.HiddenInput />
                  <Checkbox.Control w={"16px"} h={"16px"} rounded={"4px"} />
                  <Checkbox.Label color={"gray.700"}>
                    Remember for 30 days
                  </Checkbox.Label>
                </Checkbox.Root>{" "}
                <Link
                  fontSize={"14px"}
                  color={"#6941C6"}
                  fontWeight={"semibold"}
                >
                  Forgot Password
                </Link>
              </Flex>
              <Button
                onClick={() => navigate("/admin/dashboard")}
              >
                Sign in
              </Button>
            </Fieldset.Content>
          </Fieldset.Root>
        </Flex>
      </Flex>
    </Flex>
  )
}
