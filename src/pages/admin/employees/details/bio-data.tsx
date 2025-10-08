import { BioDataItem } from '@/components/collection/biodata-item';
import { PageTitle } from '@/components/common/page-title';
import { Button } from '@/components/ui/button';
import { Box, Flex, HStack, Stack } from '@chakra-ui/react';

const BioData = () => {
  return (
    <Box className='max-w-[936px] m-auto'>
      <Flex justify='space-between' align='center'>
        <PageTitle title='Bio Data' subText='Employee Company Data' fontSize='18px' />
        <HStack gap={3}>
          <Button variant='outline'>Cancel</Button>
          <Button>Edit Details</Button>
        </HStack>
      </Flex>

      <Stack>
        {bioData.map((data, index) => (
          <BioDataItem
            key={index}
            label={data.label}
            value={data.value}
            textarea={data.label === 'Home address'}
          />
        ))}
      </Stack>
    </Box>
  );
};

const bioData = [
  {
    label: 'Surname',
    value: 'Famakinde',
  },
  {
    label: 'Other names',
    value: 'Taiwo',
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
