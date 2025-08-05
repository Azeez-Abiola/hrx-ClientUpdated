import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
} from "./pagination"
import { Box, Button, Flex, Image } from "@chakra-ui/react"

type Props = {
  totalPages: number
  currentPage: number
  onPageChange: (page: number) => void
}

const PaginationList = ({ totalPages, currentPage, onPageChange }: Props) => {
  const handlePrevious = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1)
    }
  }

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1)
    }
  }

  return (
    <Box className="w-full" border="1px solid #EAECF0" bg="white" px={4} py={4}>
      <Flex justify="space-between" align="center">
        <Button
          variant="solid"
          border="1px solid #D0D5DD"
          h="36px"
          rounded={"8px"}
          bg="white"
          color={"#344054"}
          onClick={handlePrevious}
          disabled={currentPage === 1}
        >
          <Image src="/icons/arrow-left.svg" />
          Previous
        </Button>

        <Pagination>
          <PaginationContent className="gap-1 text-gray-600">
            {Array.from({ length: totalPages }, (_, i) => {
              const page = i + 1
              const isActive = currentPage === page
              return (
                <PaginationItem key={page}>
                  <PaginationLink
                    onClick={() => onPageChange(page)}
                    isActive={isActive}
                    className={`h-9 w-9 rounded-md text-sm font-medium ${
                      isActive ? "bg-[#EAECF0]" : ""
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
          rounded={"8px"}
          bg="white"
          color={"#344054"}
          onClick={handleNext}
          disabled={currentPage === totalPages}
        >
          Next
          <Image src="/icons/arrow-right.svg" />
        </Button>
      </Flex>
    </Box>
  )
}

export default PaginationList
