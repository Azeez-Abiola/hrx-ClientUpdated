import { useEffect } from "react"
import { Flex, createListCollection } from "@chakra-ui/react"
import { Divider } from "@/components/ui/divider"
import { PageTitle } from "@/components/ui/page-title"
import { SectionBox } from "@/components/ui/section-box"
import useDepartmentStore from "@/store/department"

const CompanyComms = () => {
    const { departments, fetchDepartments } = useDepartmentStore();

    useEffect(() => {
        if (!departments.length) {
            fetchDepartments();
        }
    }, [departments.length, fetchDepartments]);

    const departmentList = createListCollection({
        items: departments.map((d) => ({
            label: d.name,
            value: d._id
        }))
    });

    return (
        <>
            <Flex justify='space-between'>
                <PageTitle title="Announcements" />
                <select className="bg-white border border-[#D0D5DD] rounded-[8px] p-2 font-medium text-sm">
                    <option value="">All Departments</option>
                    {departmentList.items.map((d) => (
                        <option key={d.value} value={d.value}>{d.label}</option>
                    ))}
                </select>
            </Flex>
            <Divider />
            <SectionBox bg='#F9FAFB'>

            </SectionBox>
        </>
    )
}

export default CompanyComms