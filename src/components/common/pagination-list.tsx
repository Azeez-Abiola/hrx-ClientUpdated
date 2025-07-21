import { useState } from "react"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
} from "./pagination"
import { Box, Button, Flex, Image } from "@chakra-ui/react"

const TOTAL_PAGES = 10

const PaginationList = () => {
  const [currentPage, setCurrentPage] = useState(1)

  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1)
    }
  }

  const handleNext = () => {
    if (currentPage < TOTAL_PAGES) {
      setCurrentPage(currentPage + 1)
    }
  }

  return (
    <Box
      className="w-full"
      border="1px solid #EAECF0"
      bg="white"
      borderRadius="md"
      px={4}
      py={4}
      boxShadow="sm"
    >
      <Flex justify="space-between" align="center">
        <Button
          variant="solid"
          border="1px solid #D0D5DD"
          h="36px"
          w="111px"
          borderRadius="8px"
          onClick={handlePrevious}
          disabled={currentPage === 1}
        >
          <Image src="/icons/arrow-left.svg"/>
         Previous
        </Button>

        <Pagination>
          <PaginationContent className="gap-1 text-gray-600">
            {Array.from({ length: TOTAL_PAGES }, (_, i) => {
              const page = i + 1
              const isActive = currentPage === page
              return (
                <PaginationItem key={page}>
                  <PaginationLink
                    onClick={() => setCurrentPage(page)}
                    isActive={isActive}
                    className={`h-9 w-9 rounded-md text-sm font-medium ${
                      isActive ? "shadow-sm" : ""
                    }`}
                  >
                    {page}
                  </PaginationLink>
                </PaginationItem>
              )
            })}
          </PaginationContent>
        </Pagination>

        <Button
          variant="solid"
          border="1px solid #D0D5DD"
          h="36px"
          w="84px"
          borderRadius="8px"
          onClick={handleNext}
          disabled={currentPage === TOTAL_PAGES}
        >
          Next
          <Image src="/icons/arrow-right.svg"/>
        </Button>
      </Flex>
    </Box>
  )
}

export default PaginationList
