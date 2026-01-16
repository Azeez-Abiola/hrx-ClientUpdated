import { Button } from "@/components/ui/button";
import { PageTitle } from "@/components/ui/page-title";
import { Box, Dialog, Flex, HStack, Image, Text } from "@chakra-ui/react";
import flexBg from '@/assets/bgs/gradient-bg.png';
import { DataTable } from "@/components/ui/data-table";
import { PayslipFiles } from "@/utils/data";
import { useColumns } from "./columns";
import { useState } from "react";
import { UpdateAccountFormData } from "@/schemas";
import { UploadInvoice } from "./upload-invoice";
export default function Payslips() {
    const columns = useColumns()
    const [openModal, setOpenModal] = useState(false)

    const [setAccount, setSetAccount] = useState<UpdateAccountFormData>({
        accountName: AccountDetails.accountName,
        accountNumber: AccountDetails.accountNumber,
        bank: AccountDetails.bank
    })
    return (
        <>
            <PageTitle title="Payslips" subText="View and manage your compensations." />
            <Flex bg='white' border='1px solid #EAECF0' rounded='16px' mt={4} px={6} py={4}>
                <PageTitle title="Account Details" fontSize={'18px'} subText="Set how you receive your compensation." />
                <Box
                    bg={'white'}
                    rounded='8px'
                    w={'full'}
                    p={4}
                    border='1px solid #EAECF0'
                >
                    <HStack justify={'space-between'}>
                        <HStack>
                            <Image src="/icons/zenith-icon.svg" />
                            <Box gap={2} fontSize={'14px'}>
                                <Text>{setAccount.accountName}</Text>
                                <Text>{setAccount.accountNumber}</Text>
                            </Box>
                        </HStack>
                        <Button variant={'outline'} onClick={() => setOpenModal(true)} children={'Edit'} />
                    </HStack>
                </Box>
            </Flex>
            <Flex
                backgroundImage={`url(${flexBg})`}
                backgroundSize="cover"
                backgroundPosition="center"
                rounded='8px'
                w={'full'}
                color={'white'}
                justify={'space-between'}
                align={'center'}
                p={6}
                mt={8}
            >
                <PageTitle title="Send in your Invoice" titleColor="white" subTextColor="white" subText='This is scheduled to be sent monthly between the 10th and 15th' />
                <Button variant={'outline'} children={`Submit Invoice >`} />
            </Flex>
            <HStack mt={8} justify={'space-between'}>
                <PageTitle title="Payment History" fontSize={'18px'} subText="List of all the payslips requested" />
                <Button variant={'outline'} children={'Request Payslip'} />
            </HStack>
            <DataTable columns={columns} data={PayslipFiles} />
            <Dialog.Root open={openModal} onOpenChange={() => setOpenModal(!openModal)}>
                <Dialog.Backdrop />
                <Dialog.Positioner>
                    <Dialog.Content>
                        <UploadInvoice />
                    </Dialog.Content>
                </Dialog.Positioner>
            </Dialog.Root>
        </>
    )
}

const AccountDetails = {
    bank: ['zenith-bank'],
    accountNumber: '2209330887',
    accountName: 'Teniola Kalaro Vienna'
}
