import { Button } from '@/components/ui/button'
import { InlineProgress } from '@/components/ui/inline-progress'
import { ExitEmployeeTabs } from '@/pages/admin/exits/exit-employee-tabs'
import { Applicant, Employee } from '@/utils/model'
import { Accordion, Flex, HStack, IconButton, Image, Span, Text } from '@chakra-ui/react'
import { useState } from 'react'
import { BiChevronUp } from 'react-icons/bi'
import { BsClock } from 'react-icons/bs'

export interface ExitCardProps {
    employee: Applicant | Employee
    progress: number;

}
export const ExitCollapsibleCards = ({ tabs }: { tabs: ExitCardProps[] }) => {
    const [value, setValue] = useState([tabs[0].employee.name]);
    return (
        <Accordion.Root collapsible value={value} onValueChange={(e) => setValue(e.value)}>
            {tabs.map((tab, index) => (
                <Accordion.Item key={index} bg='white' border='1px solid #EAECF0' my={4} rounded='16px' px={6} py={4} value={tab.employee.name}>
                    <Accordion.ItemTrigger w={'full'}>
                        <Flex w={'full'} justifyContent={'space-between'}>
                            <Flex>
                                <Image src={tab.employee.image} w={'50px'} h={'50px'} alt="avatar" />
                                <Span ml={4}>
                                    <Text textAlign={'start'} fontSize={'18px'} fontWeight={'bold'}>{tab.employee.name}</Text>
                                    <Text textAlign={'start'} fontSize={'sm'} color={'#475467'}>ID-3245</Text>
                                </Span>
                            </Flex>
                            <HStack>
                                <InlineProgress w='214px' value={tab.progress} rangeProps={{ bg: "#7F56D9" }} showPercent />
                                <Button variant='ghost' className='bg-red-600 text-white disabled:text-[#98A2B3] disabled:bg-[#FFFFFF]' disabled={tab.progress !== 100} icon={<BsClock />} children={'Move to History'} />
                                <IconButton variant='subtle' rounded={'lg'} border={'1px solid #D0D5DD'} bg={'#F9FAFB'} children={<BiChevronUp className='size-6' color='#808080' />} />
                            </HStack>
                        </Flex>
                    </Accordion.ItemTrigger>
                    <Accordion.ItemContent>
                        <ExitEmployeeTabs />
                    </Accordion.ItemContent>
                </Accordion.Item>
            )

            )}</Accordion.Root>
    )
}