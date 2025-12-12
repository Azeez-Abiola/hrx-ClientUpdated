import { PageBreadcrumb } from "@/components/ui/page-breadcrumb"
import { Box, Grid, GridItem, Icon, Tabs, Text } from "@chakra-ui/react"
import { BiChevronDownSquare, BiLinkAlt, BiPhone, BiUser } from "react-icons/bi"
import { Bs123, BsInputCursor, BsListCheck, BsPercent, BsSoundwave } from "react-icons/bs"
import { CgMail } from "react-icons/cg"
import { TbAlignBoxLeftTop, TbCurrencyNaira, TbQrcode } from "react-icons/tb"
import { CiCalendarDate } from "react-icons/ci"
import { MdOutlineCheckBox } from "react-icons/md"
import { RxTable } from "react-icons/rx"
import { FiImage } from "react-icons/fi"
import { LuPencilLine, LuUpload } from "react-icons/lu"
import { PiAddressBook, PiFilmStripBold } from "react-icons/pi";
import { ConsentForm } from "./consent-form"
import { PageTitle } from "@/components/ui/page-title"

export default function NewDocument() {
    return (
        <>
            <Box bg={'white'} borderBottom={'1px solid #EAECF0'} pl={20} mt={-6} w={'full'} py={7}>
                <PageBreadcrumb className="mb-4" items={[{ label: 'Documents', to: '/admin/applications/documents' }, { label: 'Create Document' }]} />
                <PageTitle title="Create Document" />
            </Box>
            <Box w={'full'} bg={'#F9FAFB'}>
                <Tabs.Root w={'full'} defaultValue={'biodata-form'} orientation="vertical">
                    <Tabs.List p={6} borderRight={'1px solid #EAECF0'} defaultValue={'2'} >
                        <Tabs.Trigger _selected={{ borderLeft: '2px solid #EF0909', borderRight: 'none', color: '#EF0909', }} fontSize={'14px'} fontWeight={'semibold'} pl={2} value="consent-form">Consent Form</Tabs.Trigger>
                        <Tabs.Trigger _selected={{ borderLeft: '2px solid #EF0909', borderRight: 'none', color: '#EF0909', }} fontSize={'14px'} fontWeight={'semibold'} pl={2} value="insurance">Insurance</Tabs.Trigger>
                        <Tabs.Trigger _selected={{ borderLeft: '2px solid #EF0909', borderRight: 'none', color: '#EF0909', }} fontSize={'14px'} fontWeight={'semibold'} pl={2} value="biodata-form">BioData Form</Tabs.Trigger>
                        <Tabs.Trigger _selected={{ borderLeft: '2px solid #EF0909', borderRight: 'none', color: '#EF0909', }} fontSize={'14px'} fontWeight={'semibold'} pl={2} value='emergency-contact'>Emergency Contact</Tabs.Trigger>
                        <Tabs.Trigger _selected={{ borderLeft: '2px solid #EF0909', borderRight: 'none', color: '#EF0909', }} fontSize={'14px'} fontWeight={'semibold'} pl={2} value='medical-exam'>Medical Exam</Tabs.Trigger>
                        <Tabs.Trigger _selected={{ borderLeft: '2px solid #EF0909', borderRight: 'none', color: '#EF0909', }} fontSize={'14px'} fontWeight={'semibold'} pl={2} value='attestation'>Attestation</Tabs.Trigger>
                        <Tabs.Trigger _selected={{ borderLeft: '2px solid #EF0909', borderRight: 'none', color: '#EF0909', }} fontSize={'14px'} fontWeight={'semibold'} pl={2} value='insurance-form'>Insurance Form</Tabs.Trigger>
                        <Tabs.Trigger _selected={{ borderLeft: '2px solid #EF0909', borderRight: 'none', color: '#EF0909', }} fontSize={'14px'} fontWeight={'semibold'} pl={2} value='Documents'>Documents</Tabs.Trigger>
                    </Tabs.List>
                    <Box p={6}>
                        <Box>
                            <Text my={2} color={'#667085'} className="font-bold text-sm">Basic Fields</Text>
                            <Grid gap={3} templateColumns={'repeat(2,1fr)'} >
                                {basicFields.map((field, index) => (
                                    <GridItem rounded={'lg'} className=" justify-items-center content-center" h={'88px'} bg={'white'} w={'108px'} key={index}>
                                        <Icon className="size-6 mb-2">{field.icon}</Icon>
                                        <Text textAlign={'center'} fontSize={'14px'}>{field.label}</Text>
                                    </GridItem>
                                ))}
                            </Grid>
                        </Box>
                        <Box my={6}>
                            <Text my={3} color={'#667085'} className="font-bold text-sm">Advanced Fields</Text>
                            <Grid gap={3} templateColumns={'repeat(2,1fr)'} >
                                {AdvancedFields.map((field, index) => (
                                    <GridItem rounded={'lg'} className=" justify-items-center content-center" h={'88px'} bg={'white'} w={'108px'} key={index}>
                                        <Icon className="size-6 mb-2">{field.icon}</Icon>
                                        <Text textAlign={'center'} fontSize={'14px'}>{field.label}</Text>
                                    </GridItem>
                                ))}
                            </Grid>
                        </Box>
                    </Box>
                    <Tabs.Content mt={0} w={'66.3%'} value="biodata-form">
                        <ConsentForm />
                    </Tabs.Content>
                </Tabs.Root>
            </Box>
        </>
    )
}

const basicFields: { icon: React.ReactElement, label: string }[] = [
    {
        icon: <BiUser />,
        label: 'Name'
    },
    {
        icon: <CgMail />,
        label: 'Email'
    },
    {
        icon: <PiAddressBook />,
        label: 'Address'
    },
    {
        icon: <BiPhone />,
        label: 'Phone'
    },
    {
        icon: <BsInputCursor />,
        label: 'Single Line'
    },
    {
        icon: <TbAlignBoxLeftTop />,
        label: 'Multi Line'
    },
    {
        icon: <Bs123 />,
        label: 'Number'
    },
    {
        icon: <CiCalendarDate />,
        label: 'Date-Time'
    },
    {
        icon: <BsListCheck />,
        label: 'Multi Select'
    },
    {
        icon: <BiChevronDownSquare />,
        label: 'Drop Down'
    },
    {
        icon: <MdOutlineCheckBox />,
        label: 'Checkbox'
    },
    {
        icon: <RxTable />,
        label: 'Table'
    }

]

const AdvancedFields: { icon: React.ReactElement, label: string }[] = [
    {
        icon: <BiLinkAlt />,
        label: 'url'
    },
    {
        icon: <FiImage />,
        label: 'Image'
    },
    {
        icon: <BsPercent />,
        label: 'percentage'
    },
    {
        icon: <TbCurrencyNaira />,
        label: 'Currency'
    },
    {
        icon: <LuPencilLine />,
        label: 'Signature'
    },
    {
        icon: <LuUpload />,
        label: 'File Upload'
    },
    {
        icon: <BsSoundwave />,
        label: 'Audio'
    },
    {
        icon: <PiFilmStripBold />,
        label: 'Video'
    },
    {
        icon: <CiCalendarDate />,
        label: 'Date-Time'
    },
    {
        icon: <TbQrcode />,
        label: 'QR Code'
    }
]