import { Button } from '@/components/ui/button';
import { Divider } from '@/components/ui/divider';
import { PageTitle } from '@/components/ui/page-title';
import { Box, Flex, Image, Text } from '@chakra-ui/react';

interface FinancialBenefit {
    title: string;
    value: string;
    highlighted?: boolean;
}

export interface DataListCardsProps {
    icon: string;
    title: string;
    subText: string;
    dataList: FinancialBenefit[];
    buttonText: string;
}

interface DataListCardData {
    data: DataListCardsProps;
    width?: string | number;
}

export const DataListCards = ({ data, width }: DataListCardData) => {
    return (
        <Flex justify={'space-between'} direction={'column'} bg='white' w={width} border='1px solid #EAECF0' rounded='16px' px={6} py={4}>
            <Box>
                <Box>
                    <Image src={data.icon} />
                    <PageTitle
                        mt={1}
                        title={data.title}
                        spacing={1}
                        fontSize='18px'
                        subText={data.subText}
                    />
                    <Divider my={5} />
                </Box>
                <Box mt={4}>
                    {data.dataList.map((benefit, index) => (
                        <Box>
                            <Flex justify={'space-between'} align={'center'} key={index}>
                                <PageTitle title={benefit.title} fontWeight={'medium'} spacing={1} fontSize='14px' />
                                {benefit.highlighted ? (
                                    <Flex
                                        justify={'center'}
                                        align={'center'}
                                        rounded={'full'}
                                        bg={'#ECFDF3'}
                                        fontSize={'14px'}
                                        p={'2px 8px'}
                                        fontWeight={'medium'}
                                        border={'1px solid #ABEFC6'}
                                        color={'#067647'}
                                    >
                                        {benefit.value}
                                    </Flex>
                                ) : (
                                    <Text fontSize={'14px'}>{benefit.value}</Text>
                                )}
                            </Flex>
                            <Divider my={5} />
                        </Box>
                    ))}
                </Box>
            </Box>
            <Box placeSelf={'end'}><Button variant='outline' >{data.buttonText}</Button></Box>
        </Flex>
    );
};

