import { Image, Text, HStack, Checkbox, Center, Box, Flex } from "@chakra-ui/react"
import FileType from "@/assets/images/file-type-icon.png"
import type { Applicant } from "@/utils/model"
import { BsArrowRight } from "react-icons/bs"
import type { ColumnDef } from "@tanstack/react-table"

export const useColumns = (): ColumnDef<Applicant, unknown>[] => {
return [
  {
    accessorKey: "Select",
    header: () => (
      <Checkbox.Root>
        <Checkbox.HiddenInput />
        <Checkbox.Control />
      </Checkbox.Root>
    ),
    cell: () => (
      <Checkbox.Root>
        <Checkbox.HiddenInput />
        <Checkbox.Control />
      </Checkbox.Root>
    ),
  },
  {
    accessorKey: "applicant_name",
    header: "Applicant Name",
    cell: (row: any) => (
      <Flex>
        <Center mr={2}>
          <Image boxSize="40px" src={row.image} />
        </Center>
        <Box>
          <Text color={"#101828"} fontWeight="medium">
            {row.name}
          </Text>
          <Text fontSize="sm" color="gray.500">
            ID- 0345
          </Text>
        </Box>
      </Flex>
    ),
  },
  {
    accessorKey: "applicant_email",
    header: "Applicant Email",
    cell: (row: any) => `${row.email}`,
  },
  {
    accessorKey: "role",
    header: "Role",
    cell: (row: any) => (
      <Text
        maxW={"163px"}
        overflow="hidden"
        textOverflow="ellipsis"
        whiteSpace="nowrap"
      >
        {row.role}
      </Text>
    ),
  },
  {
    accessorKey: "recruiter",
    header: "Recruiter",
    cell: (row: any) => `${row.recruiter}`,
  },
  {
    accessorKey: "duration",
    header: "Duration",
    cell: (row: any) => `${row.duration}`,
  },
  {
    accessorKey: "due_date_time",
    header: "Due Date & Time",
    cell: (row: any) => `${row.dueDate}`,
  },
  {
    accessorKey: "caseStudy",
    header: "Case Study",
    cell: (row: any) => (
      <HStack bg={"#EAECF0"} px={"12px"} py={"4px"} rounded={"16px"} gap={2}>
        <Image src={FileType} boxSize="20px" />
        <Text fontSize={"12px"}>{row.caseStudy}</Text>
      </HStack>
    ),
  },
  {
    accessorKey: "arrow",
    header: () => <BsArrowRight size={"15px"} />,
    cell: () => <BsArrowRight size={"15px"} />,
  },
];
}