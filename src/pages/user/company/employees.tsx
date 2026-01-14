import { useEffect } from "react";
import { PageTitle } from "@/components/ui/page-title"
import useDepartmentStore from "@/store/department"
import { createListCollection, Flex, HStack } from "@chakra-ui/react";
import { SectionBox } from "@/components/ui/section-box";
import { SearchInput } from "@/components/ui/search-input";

const CompanyEmployees = () => {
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
            <Flex justify='space-between' align='center' mb={6}>
                <PageTitle title="Employees" subText="View all team members across the organization" />
                <select className="bg-white border border-[#D0D5DD] rounded-[8px] p-2 font-semibold text-sm">
                    <option value="">All Departments</option>
                    {departmentList.items.map((d) => (
                        <option key={d.value} value={d.value}>{d.label}</option>
                    ))}
                </select>
            </Flex>
            <SectionBox>
                <HStack justify='space-between'>
                    <PageTitle title="Team Members" subText="Manage your team members and their account permissions here." fontSize='18px' spacing={1} />
                    <SearchInput />
                </HStack>
            </SectionBox>
        </>
    )
}

export default CompanyEmployees