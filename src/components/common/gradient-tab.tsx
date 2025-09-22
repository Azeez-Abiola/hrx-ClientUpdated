import { Box, Tabs } from "@chakra-ui/react";

export const GradientTab: React.FC<{ value: string; children: React.ReactNode; activeTab: string, variant: string }> = ({ value, children, activeTab, variant }) => (
  <Tabs.Trigger
    value={value}
    position="relative"
    p={activeTab ? 4 : 6}
    color={activeTab === value ? variant === "secondary" ? 'white' : "black" : "#344054"}
    fontWeight="semibold"
    bg={activeTab === value ? variant === "secondary" ? "linear-gradient(to right, #406771, #B35661, #B34417, #8A29E7, #CCA2F5)" : "gray.50" : "transparent"}
    borderTopRadius="md"
    borderBottomRadius={variant === "secondary" ? "md" : "none"}

  >
    {children}
    {activeTab === value && variant !== "secondary" && (
      <Box
        position="absolute"
        bottom={0}
        left={0}
        right={0}
        height="0.5px"
        bg="linear-gradient(to right, #406771, #B35661, #B34417, #8A29E7, #CCA2F5)"
      />
    )}
  </Tabs.Trigger>
);