import {
  Span,
  Table,
  Text,
  Image,
  Flex,
  Center,
  Checkbox,
  Box,
} from "@chakra-ui/react"
import profilePicture from "@/assets/images/avatar-1.png"
import fileType from "@/assets/images/file-type-icon.png"
import { LuArrowRight } from "react-icons/lu"
import PaginationList from "./pagination-list"

export const TableData = () => {
  return (
    <Box mx={10} rounded={"4xl"}>
      <Table.Root
        size={"lg"}
        roundedTop={"lg"}
        borderWidth={"thin"}
        color={"black"}
        shadow={"lg"}
        striped
        overflow={"hidden"}
      >
        <Table.Header>
          <Table.Row>
            <Table.ColumnHeader>
              <Checkbox.Root>
                <Checkbox.HiddenInput />
                <Checkbox.Control />
              </Checkbox.Root>
            </Table.ColumnHeader>
            <Table.ColumnHeader color={"dark.700"}>
              Applicant Name
            </Table.ColumnHeader>
            <Table.ColumnHeader color={"dark.700"}>
              Applicant Email
            </Table.ColumnHeader>
            <Table.ColumnHeader color={"dark.700"}>Role</Table.ColumnHeader>
            <Table.ColumnHeader color={"dark.700"}>
              Recruiter
            </Table.ColumnHeader>
            <Table.ColumnHeader color={"dark.700"}>Duration</Table.ColumnHeader>
            <Table.ColumnHeader color={"dark.700"}>
              Due Date & Time
            </Table.ColumnHeader>
            <Table.ColumnHeader color={"dark.700"}>
              Case Study
            </Table.ColumnHeader>
            <Table.ColumnHeader></Table.ColumnHeader>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          <Table.Row fontSize={"14px"}>
            <Table.Cell>
              <Checkbox.Root>
                <Checkbox.HiddenInput />
                <Checkbox.Control />
              </Checkbox.Root>
            </Table.Cell>
            <Table.Cell>
              <Flex>
                <Center mr={2}>
                  <Image className="w-[40px]" src={profilePicture} />
                </Center>
                <Span fontSize={"14px"}>
                  <Text fontWeight={"medium"}>Kareem Adetula</Text>
                  <Text color={"dark.700"}>ID- 0345</Text>
                </Span>
              </Flex>
            </Table.Cell>
            <Table.Cell color={"dark.700"}>Kareem@gmail.com</Table.Cell>
            <Table.Cell color={"dark.700"}>
              Maintenance Supervisor (Electrical)
            </Table.Cell>
            <Table.Cell color={"dark.700"}>Jerry Uke</Table.Cell>
            <Table.Cell color={"dark.700"}>24hrs</Table.Cell>
            <Table.Cell color={"dark.700"}>
              20th June, 2025 - 12:00pm
            </Table.Cell>
            <Table.Cell color={"dark.700"}>
              <Span bg={"#EAECF0"} p={3} rounded={"3xl"}>
                <Image
                  className="size-[20px]"
                  display={"inline"}
                  src={fileType}
                  mr={1}
                />
                Assessment text.pdf
              </Span>
            </Table.Cell>
            <Table.Cell color={"#475467"}>
              <LuArrowRight size={"20px"} />
            </Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table.Root>
      <PaginationList />
    </Box>
  )
}
