import avatar from '@/assets/images/avatar-1.png'
import { Button } from '@/components/ui/button'
import { InlineProgress } from '@/components/ui/inline-progress'
import { Box, Collapsible, Flex, HStack, IconButton, Image, Span, Text } from '@chakra-ui/react'
import { BiChevronRight, BiChevronUp } from 'react-icons/bi'
import { BsClock } from 'react-icons/bs'
export const ExitCollapsibleCards = () => {
    return (
        <Collapsible.Root open defaultOpen>
            <Collapsible.Trigger w={'full'}>
                <Flex w={'full'} justifyContent={'space-between'}>
                    <Flex>
                        <Image src={avatar} w={'50px'} h={'50px'} alt="avatar" />
                        <Span ml={4}>
                            <Text textAlign={'start'} fontSize={'18px'} fontWeight={'bold'}>John Doe</Text>
                            <Text textAlign={'start'} fontSize={'sm'} color={'#475467'}>ID-3245</Text>
                        </Span>
                    </Flex>
                    <HStack>
                        <InlineProgress w='214px' value={60} rangeProps={{ bg: "#7F56D9" }} showPercent />
                        <Button variant='ghost' disabled icon={<BsClock />} children={'Move to History'} />
                        <IconButton variant='subtle' rounded={'lg'} border={'1px solid #D0D5DD'} bg={'#F9FAFB'} children={<BiChevronUp className='size-6' color='#808080' />} />
                    </HStack>
                </Flex>
            </Collapsible.Trigger>
            <Collapsible.Content>

            </Collapsible.Content>
        </Collapsible.Root>
    )
}