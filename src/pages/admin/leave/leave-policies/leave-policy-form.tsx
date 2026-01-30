import { Button } from "@/components/ui/button";
import { Divider } from "@/components/ui/divider";
import { PageTitle } from "@/components/ui/page-title";
import { RHFCheckbox, RHFInput, RHFRadio, RHFTextarea } from "@/components/ui/rhf-fields/rhf-fields";
import { LeaveFormData } from "@/schemas";
import { leaveTypes } from "@/utils/data";
import { LeaveType } from "@/utils/model";
import { createListCollection, Flex, HStack } from "@chakra-ui/react";
import { useForm } from "react-hook-form";
import { useLocation } from "react-router-dom";

export default function LeavePolicyForm() {
    const {
        control
    } = useForm<LeaveFormData>();
    const { state } = useLocation();
    const user = (state?.user as LeaveType | undefined) || undefined;
    return (
        <div>
            <PageTitle title={user ? `${user.label}` : 'Leave Policy Form'} />
            <HStack mt={8} justify={'space-between'}>
                <PageTitle title='Bio Data' fontSize={'18px'} />
                <Flex gap={2}>
                    <Button variant='outline'>Cancel</Button>
                    <Button variant='primary'>Save Policy</Button>
                </Flex>
            </HStack>
            <Divider />
            <form action="">
                <RHFInput name='policyName' control={control} labelWidth={'280px'} width={'70%'} readOnly value={user?.label} label="Policy Name" description="This policy  name should not exceed 50 characters" placeholder="Enter Policy Name" />
                <Divider />
                <RHFTextarea name="policyInfo" labelWidth={'280px'} width={'70%'} control={control} readOnly value={user?.description} label="Tell us more about the leave information" description="This description should not exceed 250 characters" placeholder="Enter Description" />
                <Divider />
                <RHFRadio name="visibilityToEmployees" control={control} labelWidth={'280px'} width={'70%'} label="Leave Payment Method" description="How should leave days be paid and calculated for payroll processing" buttonDirection="column" options={leavePaymentMethod} />
                <Divider />
                <RHFInput name="policyDependent" control={control} readOnly value={policies.items[6].label} width={'70%'} labelWidth={'280px'} label="Policy Dependent" description="Select the leave policy that this policy is dependent on" />
                <Divider />
                <RHFInput name="employeeCategory" control={control} readOnly value={category.items[0].label} width={'70%'} labelWidth={'280px'} label="Employee Category" description="which employee category should this be applied to" />
                <Divider />
                <RHFInput name="paygrade" control={control} readOnly value={'All'} width={'70%'} labelWidth={'280px'} label="Paygrade" description="Select the paygrade that this policy is applicable to" />
                <Divider />
                <RHFCheckbox name="serviceEligiblity" control={control} readOnly labelWidth={'280px'} width={'70%'} label="Service Eligibility" options={[{ label: 'Add Length of Service Eligibility? (Optional)', value: 'true' }]} />
                <Divider />
                <RHFCheckbox name="leavePolicyNature" control={control} labelWidth={'280px'} width={'70%'} label="Leave Policy Nature" description="How should leave days be paid and calculated for payroll processing" buttonDirection="column" options={[{ label: 'Splittable?', value: 'true' }]} />
                <Divider />
                <RHFInput name="eligiblityGender" control={control} width={'70%'} labelWidth={'280px'} label="Eligiblity Gender" placeholder="Select Gender" readOnly value={'Both (Male & Female)'} />
                <Divider />
                <RHFRadio name="visibilityToEmployees" control={control} labelWidth={'280px'} width={'70%'} label="Visibility to Employees?" buttonDirection='row' options={options} />
                <Divider />
                <RHFRadio name="restrictAccess" control={control} labelWidth={'280px'} width={'70%'} label="Restrict access during employee leave?" buttonDirection='row' options={options} />
                <Divider />
                <RHFRadio name="backdateLeaveRequests" control={control} labelWidth={'280px'} width={'70%'} label="Backdate Leave Requests?" buttonDirection='row' options={options} />
                <Divider />
                <RHFRadio name="provideLeaveReason" control={control} labelWidth={'280px'} width={'70%'} label="Provide Leave Reason?" buttonDirection='row' options={options} />
                <Divider />
                <RHFRadio name="disableReliefOfficer" control={control} labelWidth={'280px'} width={'70%'} label="Disable Relief Officer?" buttonDirection='row' options={options} />
                <Divider />
                <RHFRadio name="includeWeekends" control={control} labelWidth={'280px'} width={'70%'} label="Include weekends in leave days?" buttonDirection='row' options={options} />
                <Divider />
                <RHFRadio name="includePublicHolidays" control={control} labelWidth={'280px'} width={'70%'} label="Include public holidays as leave?" buttonDirection='row' options={options} />
            </form>
        </div>
    )
}

const policies = createListCollection({
    items: [...leaveTypes.map((l) => ({ label: l.label, value: l.id })), { label: 'Not Dependent', value: 0 }]
});

const category = createListCollection({
    items: [
        { label: 'Both(Confirmed and Unconfirmed)', value: 'both' },
        { label: 'Confirmed', value: 'confirmed' },
        { label: 'Unconfirmed', value: 'unconfirmed' },


    ]
}
)

const leavePaymentMethod = [
    { label: 'Direct Leave-Payroll Integration', value: 'direct' },
    { label: 'Leave via Time Tracking to Payroll', value: 'payroll-timetracking' },
]

const options = [
    { label: 'Yes', value: 'true' },
    { label: 'No', value: 'false' }
]