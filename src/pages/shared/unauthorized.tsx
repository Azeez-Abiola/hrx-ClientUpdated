import { Link } from "react-router-dom"
import { VStack } from "@chakra-ui/react"
import { GoStop } from "react-icons/go"
import { isAdmin } from "@/store/auth"

export const Unauthorized = () => {
  return (
    <VStack mt='3rem'>
      <GoStop size={50} />
      <span className='text-center text-gray-500'>
        You don't have permission to access this page.
      </span>
      <Link
        to={isAdmin() ? '/admin/dashboard' : '/user/dashboard'}
        className='underline text-gray-500'
      >
        Back to home
      </Link>
    </VStack>
  )
}