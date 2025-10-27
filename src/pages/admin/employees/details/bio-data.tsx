import { useNavigate } from 'react-router-dom';
import { EmployeeDataItem } from '@/components/collection/employee-data-item';
import { PageTitle } from '@/components/common/page-title';
import { Button } from '@/components/ui/button';
import { Flex, HStack, Stack } from '@chakra-ui/react';
import { User } from '@/utils/model';

const BioData = ({ user }: { user?: User }) => {
  const navigate = useNavigate();

  return (
    <>
      <Flex justify='space-between' align='center' className='mb-5'>
        <PageTitle title='Bio Data' subText='Employee Company Data' fontSize='18px' />
        <HStack gap={3}>
          <Button variant='outline' onClick={() => navigate(-1)}>Cancel</Button>
          <Button>Edit Details</Button>
        </HStack>
      </Flex>

      <Stack>
        {makeBioData(user).map((data, index) => (
          <EmployeeDataItem
            key={index}
            label={data.label}
            value={data.value}
            textarea={data.label === 'Home address'}
          />
        ))}
      </Stack>
    </>
  );
};

const makeBioData = (u?: User) => [
  {
    label: 'Surname',
    value: u?.lastName ?? '_',
  },
  {
    label: 'Other names',
    value: u?.firstName ?? '-',
  },
  {
    label: 'Home address',
    value: u?.homeAddress ?? '-',
  },
  {
    label: 'Telephone',
    value: u?.phone ?? '-',
  },
  {
    label: 'Email',
    value: u?.email ?? '-',
  },
  {
    label: 'Sex',
    value: u?.sex ?? '-',
  },
  {
    label: 'Age',
    value: u?.age ?? '-',
  },
  {
    label: 'Date of Birth',
    value: u?.dateOfBirth ?? '-',
  },
  {
    label: 'Nationality',
    value: u?.nationality ?? '-',
  },
  {
    label: 'State of Origin',
    value: u?.stateOfOrigin ?? '-',
  },
  {
    label: 'Social profiles',
    value: ['twitter.com/taiwofams', 'facebook.com/taiwofams', 'linkedin.com/company/taiwofams'],
  },
];

export default BioData;