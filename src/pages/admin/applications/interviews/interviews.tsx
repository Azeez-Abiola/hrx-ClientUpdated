import { PageTitle } from "@/components/common/page-title"
import { Button } from "@/components/ui/button"
import { Breadcrumb, Flex, HStack } from "@chakra-ui/react"
import { BsHouse } from "react-icons/bs"

export const NewInterviews = () => {
    return (
        <>
            <Breadcrumb.Root my={4}>
                <Breadcrumb.List>
                    <Breadcrumb.Item><Breadcrumb.Link mx={1}><BsHouse /></Breadcrumb.Link></Breadcrumb.Item>
                    <Breadcrumb.Separator />
                    <Breadcrumb.Item><Breadcrumb.Link mx={1}>Interviews</Breadcrumb.Link></Breadcrumb.Item>
                    <Breadcrumb.Separator />
                    <Breadcrumb.Item><Breadcrumb.CurrentLink mx={1} fontWeight={"semibold"}>New Interviews</Breadcrumb.CurrentLink></Breadcrumb.Item>
                </Breadcrumb.List>
            </Breadcrumb.Root>
            <Flex justifyContent={'space-between'} mb={8} alignContent={'center'} borderBottom={'1px solid #EAECF0'} py={'1rem'}>
                <PageTitle title="New Interview Event" />
                <HStack>
                    <Button variant="ghost" children='Cancel' />
                    <Button variant="primary" children='Submit' />
                </HStack>
            </Flex>
        </>
    )
}