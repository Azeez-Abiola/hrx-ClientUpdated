import { Heading, Stack, Text } from '@chakra-ui/react';

interface PageTitleProps {
  title: string;
  titleColor?: string;
  subText?: string;
  fontSize?: string | number;
  fontWeight?: string | number;
  subTextColor?: string;
  spacing?: string | number;
  py?: string | number;
  mb?: string | number;
  mt?: string | number;
}

export const PageTitle = ({
  title,
  titleColor = '#101828',
  subText,
  fontSize = '30px',
  fontWeight = 'bold',
  subTextColor = 'gray.500',
  spacing = 2,
  py,
  mb,
  mt
}: PageTitleProps) => {
  return (
    <Stack gap={spacing} mb={mb} mt={mt} py={py} maxW='500px'>
      <Heading fontSize={fontSize} fontWeight={fontWeight} color={titleColor}>
        {title}
      </Heading>
      {subText && (
        <Text fontSize='sm' color={subTextColor}>
          {subText}
        </Text>
      )}
    </Stack>
  );
};