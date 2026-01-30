import { PageTitle } from '@/components/ui/page-title';
import { Button } from '@/components/ui/button';
import { createListCollection, Flex, HStack } from '@chakra-ui/react';
import { useForm } from 'react-hook-form';
import type { ApplicationFormData } from '@/schemas/index';
import { RHFInput, RHFSelect, RHFTextarea } from '@/components/ui/rhf-fields/rhf-fields';
import { PageBreadcrumb } from '@/components/ui/page-breadcrumb';
import { Divider } from '@/components/ui/divider';

const NewApplications = () => {
  const { control } = useForm<ApplicationFormData>({
    defaultValues: {
      gender: [],
    },
  });

  return (
    <Flex flexDirection={'column'} p={'2rem'}>
      <PageBreadcrumb
        my={4}
        items={[
          { label: 'Job Applications', to: '/admin/applications/jobs' },
          { label: 'New Applications', isCurrent: true },
        ]}
      />
      <Flex
        justifyContent={'space-between'}
        mt={'1rem'}
        borderBottom={'1px solid #EAECF0'}
        pb={'2rem'}
      >
        <PageTitle title='New Applications' />
        <HStack>
          <Button variant='ghost' disabled children='Save to drafts' />
          <Button variant='ghost' children='Cancel' onClick={() => window.history.back()} />
          <Button variant='primary' children='Submit' />
        </HStack>
      </Flex>
      <form >
        <RHFSelect name="jobTitle" control={control} width={'90%'} collection={jobRequest} placeholder="Select" label="Job Title" description="Select from the requirement requests" />
        <Divider />
        <RHFInput name="department" control={control} width={'90%'} label="Department" value={jobRequest.items[0].department} />
        <Divider />
        <RHFTextarea name="jobDescription" control={control} width={'90%'} label="Description" placeholder="Select" description="A quick description of the job role." />
        <Divider />
        <RHFInput name="experienceLevel" control={control} width={'90%'} label="Experience Level" placeholder="Select" />
        <Divider />
        <RHFInput name="qualification" control={control} width={'90%'} label="Qualification of applicant" placeholder="Select" />
        <Divider />
        <RHFInput name="location" control={control} width={'90%'} label="Location" placeholder="Select" />
        <Divider />
        <RHFSelect name="gender" control={control} width={'90%'} collection={genderOptions} placeholder='Select' label='Gender' />
        <Divider />
        <RHFInput name="vacancies" control={control} width={'90%'} label="Vacancies" placeholder="Select" />
        <Divider />
        <RHFInput name="status" control={control} width={'90%'} label="Status" placeholder="Select" />
        <Divider />
      </form>
      <HStack className=" place-self-end  py-4">
        <Button variant="ghost" disabled children='Cancel' />
        <Button variant="primary" children='Submit' />
      </HStack>

    </Flex>
  )
}

export default NewApplications;

const jobRequest = createListCollection({
  items: [
    {
      label: 'Maintance Supervisor',
      value: 'Maintance Supervisor',
      department: 'Electrical',
      status: 'Open',
      location: 'Kano',
      gender: 'Both',
    },
    {
      label: 'Mill Electrical Engineer',
      value: 'Mill Electrical Engineer',
      department: 'Electrical',
      status: 'Open',
      location: 'Kano',
      gender: 'Both',
    },
    {
      label: 'Area Sales Representative, Ikeja',
      value: 'Area Sales Representative, Ikeja',
      department: 'Sales',
      status: 'Open',
      location: 'Kano',
      gender: 'Both',
    },
  ],
});

const genderOptions = createListCollection({
  items: [
    { label: 'Male', value: 'Male' },
    { label: 'Female', value: 'Female' },
    { label: 'Both', value: 'Both' },
  ]
})
