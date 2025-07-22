import { Table, Box, Text } from "@chakra-ui/react"
import { useMemo, useState } from "react"
import PaginationList from "../pagination-list"
import type { Column } from "@/utils/model"

const pageSize = 10

type TableProps<T> = {
  columns: Column[]
  data: T[]
}

export default function DataTable<T extends object>({
  columns,
  data,
}: TableProps<T>) {
  const [page, setPage] = useState(1)

  const pageData = useMemo(() => {
    const start = (page - 1) * pageSize
    return data.slice(start, start + pageSize)
  }, [page])

  const totalPages = Math.ceil(data.length / pageSize)

  return (
    <Box>
      <Table.Root striped border={"1px solid #EAECF0"} rounded={"lg"} size="lg">
        <Table.Header
          bg={"white"}
          fontWeight={"medium"}
          fontSize={"12px"}
          color={"#475467"}
          roundedTop={"lg"}
          rounded={"lg"}
        >
          <Table.Row bg={"white"} rounded={"lg"}>
            {columns.map((col) => (
              <Table.Cell bg={"white"} key={String(col.accessorKey)}>
                {typeof col.header === "function" ? col.header() : col.header}
              </Table.Cell>
            ))}
          </Table.Row>
        </Table.Header>
        <Table.Body color={"#475467"} fontSize={"14px"}>
          {pageData.map((row, i) => (
            <Table.Row key={i}>
              {columns.map((col) => (
                <Table.Cell maxW="200px">
                  <Box>
                    {" "}
                    {col.cell
                      ? col.cell(row)
                      : col.accessorKey
                      ? (row as any)[col.accessorKey]
                      : null}
                  </Box>
                </Table.Cell>
              ))}
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>

      <PaginationList
        totalPages={totalPages}
        currentPage={1}
        onPageChange={(newPage) => setPage(newPage)}
      />
    </Box>
  )
}
