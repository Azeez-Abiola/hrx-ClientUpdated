import { AnimatedTabContent } from "@/components/common/tab/animated-tab-content.tsx"
import { GradientTab } from "@/components/common/tab/gradient-tab.tsx"
import { Tabs } from "@chakra-ui/react"
import { useColumns } from "./columns"
import { DataTable } from "@/components/ui/data-table"
import { HandOverProcess } from "@/utils/data"
import { useState } from "react"


export const ExitEmployeeTabs = () => {
    const [activeTab, setActiveTab] = useState('handover');
    return (
        <div className="mt-4">
            <Tabs.Root value={activeTab}
                onValueChange={(activeTab) => setActiveTab(activeTab.value)} variant={'plain'} >
                <Tabs.List
                    className='py-2 px-1'
                    rounded={'4px'}
                    border={'1px solid #EAECF0'}
                    bg='#F9FAFB'
                >
                    {ExitTabs.map((tab, index) => (
                        <GradientTab variant='secondary' activeTab={activeTab} key={index} value={tab.value}>{tab.label}</GradientTab>
                    ))}
                </Tabs.List>
                <AnimatedTabContent value='handover'>
                    <TabContents />
                </AnimatedTabContent>
            </Tabs.Root>
        </div>
    )
}

const TabContents = () => {
    const columns = useColumns()
    return (
        <DataTable my={1} data={HandOverProcess} columns={columns} />
    )
}

const ExitTabs = [
    { label: 'Hand Over Process', value: 'handover' },
    { label: 'Benefits & Payroll', value: 'payroll' },
    { label: 'IT & Security', value: 'it-security' },
    { label: 'Exit Doc', value: 'exit-doc' },
    { label: 'Assets Return', value: 'assets-return' },
    { label: 'Exit Interview', value: 'exit-interview' },
    { label: 'Records', value: 'records' },
    { label: 'Goodbye', value: 'goodbye' },
    { label: 'Communication', value: 'communication' },
]

