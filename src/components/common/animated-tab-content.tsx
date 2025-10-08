import type { ReactNode } from 'react';
import { Tabs } from '@chakra-ui/react';

interface AnimatedTabContentProps {
  value?: string;
  children: ReactNode;
}

export const AnimatedTabContent = ({ value, children }: AnimatedTabContentProps) => {
  return (
    <Tabs.Content
      value={value ?? ''}
      _open={{
        animationName: 'fade-in',
        animationDuration: '1300ms',
        animationTimingFunction: 'ease-out',
      }}
      px={6}
      py={6}
      maxW='1440px'
      margin='auto'
    >
      {children}
    </Tabs.Content>
  );
};
