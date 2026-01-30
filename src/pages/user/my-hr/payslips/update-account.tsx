import { Button } from '@/components/ui/button';
import { PageTitle } from '@/components/ui/page-title';
import { RHFInput, RHFSelect } from '@/components/ui/rhf-fields/rhf-fields';
import { UpdateAccountFormData } from '@/schemas';
import { Box, createListCollection, Flex, HStack, Image } from '@chakra-ui/react';
import { useForm } from 'react-hook-form';

const AccountDetails = {
    bank: ['zenith-bank'],
    accountNumber: '2209330887',
    accountName: 'Teniola Kalaro Vienna',
};

export const UpdateAccountForm = () => {
    const { control } = useForm<UpdateAccountFormData>({
        defaultValues: {
            accountName: AccountDetails.accountName,
            accountNumber: AccountDetails.accountNumber,
            bank: AccountDetails.bank,
        },
    });
    return (
        <Box p={6}>
            <Image src='/icons/card-shield.svg' alt='leave' />
            <PageTitle title='Update Account Details' mt={4} mb={4} fontSize={'18px'} />
            <form>
                <Flex direction={'column'} gap={4}>
                    <RHFSelect
                        orientation='vertical'
                        name='bank'
                        control={control}
                        collection={bankNames}
                        label='Select Bank'
                    />
                    <RHFInput
                        name='accountNumber'
                        width={'full'}
                        orientation='vertical'
                        control={control}
                        label='Account Number'
                    />
                    <RHFInput
                        name='accountName'
                        control={control}
                        orientation='vertical'
                        label='Account Name'
                    />
                    <HStack mt={2}>
                        <Button className='w-full' variant={'outline'} children={'Cancel'} />
                        <Button className='w-full' type='submit' variant='purple' children={'Update'} />
                    </HStack>
                </Flex>
            </form>
        </Box>
    );
};

const bankNames = createListCollection({
    items: [
        { label: 'Zenith Bank', value: 'zenith-bank' },
        { label: 'FirstBank Nigeria', value: 'firstbank' },
        { label: 'GTBank', value: 'gtbank' },
    ],
});
