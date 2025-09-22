import { Heading, Stack, Text } from "@chakra-ui/react";

interface PageTitleProps {
  title: string;
  subText?: string;
  fontSize?: string | number;
  fontWeight?: string | number;
  subTextColor?: string;
  spacing?: string | number;
}

export const PageTitle = ({
  title,
  subText,
  fontSize = "30px",
  fontWeight = "bold",
  subTextColor = "gray.500",
  spacing = 1,
}: PageTitleProps) => {
  return (
    <Stack gap={spacing}>
      <Heading fontSize={fontSize} fontWeight={fontWeight} color="black">
        {title}
      </Heading>
      {subText && (
        <Text fontSize="sm" color={subTextColor}>
          {subText}
        </Text>
      )}
    </Stack>
  );
};