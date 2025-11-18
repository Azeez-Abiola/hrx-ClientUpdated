import { useForm } from 'react-hook-form';
import { Box, HStack, Stack, Text } from '@chakra-ui/react';
import { RHFInput, RHFSelect, RHFTextarea } from '../ui/rhf-fields';
import { FiCopy } from 'react-icons/fi';
import { Divider } from '../ui/divider';
import { InputGroup } from '../ui/input-group';

interface BioDataItemProps {
  label: string;
  value: string | string[] | number;
  textarea?: boolean;
  select?: boolean;
  readOnly?: boolean;
  alignItems?: string;
  collection?: any;
  isDateInput?: boolean;
  topDivider?: boolean;
}

const SocialProfiles = ({ links }: { links: string[] }) => {
  const { control } = useForm();
  return (
    <Stack>
      {links.map((link, i) => (
        <InputGroup
          key={i}
          endElement={
            <HStack className='flex font-semibold'>
              <FiCopy />
              Copy
            </HStack>
          }
        >
          <RHFInput readOnly value={link} name={link} control={control!} width='500px' />
        </InputGroup>
      ))}
    </Stack>
  );
};

export const EmployeeDataItem = ({ label, value, textarea, select, readOnly = false, alignItems = 'center', collection, isDateInput = false, topDivider = true }: BioDataItemProps) => {
  const { control } = useForm();

  const isSocial = label === 'Social profiles' && Array.isArray(value);

  return (
    <Box>
      {topDivider && <Divider />}
      <HStack justify='space-between' alignItems={alignItems}>
        <Text className='text-dark font-medium text-sm'>{label}</Text>
        {isSocial ? (
          <SocialProfiles links={value as string[]} />
        ) : textarea ? (
          <RHFTextarea
            readOnly={readOnly}
            value={value as string}
            name={label}
            control={control!}
            width='500px'
          />
        ) : select ? (
          <RHFSelect
            readOnly={readOnly}
            value={value as string}
            name={label}
            control={control!}
            width='500px'
            collection={collection}
            arrayValue={false}
          />
        ) : (
          <RHFInput
            readOnly={readOnly}
            value={value as string}
            name={label}
            control={control!}
            width='500px'
            type={isDateInput ? 'date' : 'text'}
          />
        )}
      </HStack>
    </Box>
  );
};