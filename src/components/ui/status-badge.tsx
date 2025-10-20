import { Badge, HStack, Box, Text } from "@chakra-ui/react";

type StatusKey = "active" | "inactive" | "onLeave";

const STYLES: Record<StatusKey, {
  bg: string; border: string; dot: string; text: string;
}> = {
  active: { bg: "#ECFDF3", border: "#ABEFC6", dot: "#17B26A", text: "#067647" },
  inactive: { bg: "#F8F9FC", border: "#D5D9EB", dot: "#4E5BA6", text: "#363F72" },
  onLeave: { bg: "#F8F9FC", border: "#D5D9EB", dot: "#4E5BA6", text: "#363F72" },
};

export function StatusBadge({
  status,
  label,
  rounded = "16px",
}: {
  status: StatusKey;
  label?: string;
  rounded?: string | number;
}) {
  const s = STYLES[status];
  return (
    <Badge
      size="lg"
      rounded={rounded}
      bg={s.bg}
      border={`1px solid ${s.border}`}
      px="10px"
      py="4px"
      fontWeight="500"
    >
      <HStack gap="6px">
        <Box w="6px" h="6px" rounded="full" bg={s.dot} />
        <Text as="span" fontSize="sm" color={s.text}>{label}</Text>
      </HStack>
    </Badge>
  );
}
