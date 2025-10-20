import { useNavigate } from 'react-router-dom';
import { EmployeeDataItem } from '@/components/collection/employee-data-item';
import { PageTitle } from '@/components/common/page-title';
import { Button } from '@/components/ui/button';
import { Flex, HStack, Stack } from '@chakra-ui/react';
import { UsersList } from '@/utils/model';

const BioData = ({ user }: { user?: UsersList }) => {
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

const makeBioData = (u?: UsersList) => [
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
    value:
      'Somewhere on the island shaaaaaaa. note to dev: this is a longer two/three linespaced textbox',
  },
  {
    label: 'Telephone',
    value: '+234 903 242 9938',
  },
  {
    label: 'Email',
    value: 'uix.tamara@gmail.com',
  },
  {
    label: 'Sex',
    value: 'Male',
  },
  {
    label: 'Age',
    value: '45',
  },
  {
    label: 'Date of Birth',
    value: '18th December, 2001',
  },
  {
    label: 'Nationality',
    value: 'Nigerian',
  },
  {
    label: 'State of Origin',
    value: 'Delta State',
  },
  {
    label: 'Social profiles',
    value: ['twitter.com/taiwofams', 'facebook.com/taiwofams', 'linkedin.com/company/taiwofams'],
  },
];

export default BioData;