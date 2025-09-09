import { Box, Tabs } from "@chakra-ui/react";

export const GradientTab: React.FC<{ value: string; children: React.ReactNode; activeTab: string }> = ({ value, children, activeTab }) => (
  <Tabs.Trigger 
    value={value}
    position="relative"
    p={activeTab ? 4 : 6}
    color={activeTab === value ? "black" : "#344054"}
    fontWeight="semibold"
    bg={activeTab === value ? "gray.50" : "transparent"}
    borderTopRadius="md"
  >
    {children}
    {activeTab === value && (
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