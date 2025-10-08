import { useForm } from 'react-hook-form';
import { Box, HStack, Stack, Text, InputGroup } from '@chakra-ui/react';
import { RHFInput, RHFTextarea } from '../ui/rhf-fields';
import { FiCopy } from 'react-icons/fi';
import { Divider } from '../ui/divider';

interface BioDataItemProps {
  label: string;
  value: string | string[];
  textarea?: boolean;
  select?: boolean;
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

export const EmployeeDataItem = ({ label, value, textarea }: BioDataItemProps) => {
  const { control } = useForm();

  const isSocial = label === 'Social profiles' && Array.isArray(value);

  return (
    <Box>
      <Divider />
      <HStack justify='space-between' py={5}>
        <Text className='text-dark font-medium text-sm'>{label}</Text>
        {isSocial ? (
          <SocialProfiles links={value as string[]} />
        ) : textarea ? (
          <div>
            <RHFTextarea
              readOnly
              value={value as string}
              name={label}
              control={control!}
              width='500px'
            />
          </div>
        ) : (
          <div>
            <RHFInput
              readOnly
              value={value as string}
              name={label}
              control={control!}
              width='500px'
            />
          </div>
        )}
      </HStack>
    </Box>
  );
};