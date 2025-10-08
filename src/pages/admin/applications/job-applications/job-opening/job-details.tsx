import { PageTitle } from '@/components/common/page-title';
import { RHFInput } from '@/components/ui/rhf-fields';
import type { ApplicationFormData } from '@/schemas';
import { useForm } from 'react-hook-form';
import { Stack } from '@chakra-ui/react';

export const JobDetails = () => {
  const { control } = useForm<ApplicationFormData>({});
  return (
    <>
      <PageTitle title='Job Details' />
      <Stack gap={4} my={4}>
        <RHFInput
          name='jobTitle'
          control={control}
          readOnly
          value={roles.title}
          label='Job Title'
        />
        <RHFInput
          name='department'
          control={control}
          readOnly
          value={roles.department}
          label='Department'
        />
        <RHFInput
          name='location'
          control={control}
          readOnly
          value={roles.location}
          label='Location'
        />
        <RHFInput name='gender' control={control} readOnly value={roles.gender} label='Gender' />
        <RHFInput name='status' control={control} readOnly value={roles.status} label='Status' />
      </Stack>
    </>
  );
};

const roles = {
  title: 'Maintenance Supervisor (Electrical)',
  department: 'Operations',
  description:
    'Carry out maintenance of all electrical and automated equipments and their controls while ensuring high equipment relaibility, high product quality, zero safety.',
  location: 'Kano',
  gender: 'Both',
  status: 'Open',
};
