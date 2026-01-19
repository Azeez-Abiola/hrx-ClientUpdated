import { Box, Tabs } from '@chakra-ui/react';
import { isUserRoute } from '@/utils/lib';

type GradientTabProps = {
  value?: string;
  children: React.ReactNode;
  activeTab?: string;
  variant: 'primary' | 'secondary' | 'plain';
  onClick?: () => void;
  borderRight?: string;
};

export const GradientTab: React.FC<GradientTabProps> = ({
  value,
  children,
  activeTab,
  variant,
  onClick,
  borderRight,
}) => {
  const isActive = activeTab === value;

  const bg =
    isActive
      ? (isUserRoute && variant === 'primary') ? '#182230' :
        (variant === 'secondary'
          ? 'linear-gradient(to right, #406771, #B35661, #B34417, #8A29E7, #CCA2F5)'
          : 'gray.50')
      : 'transparent';

  const color =
    isUserRoute && variant === 'primary'
      ? 'white'
      : isActive
        ? (variant === 'secondary' ? 'white' : 'black')
        : '#344054';

  return (
    <Tabs.Trigger
      value={value ?? ''}
      onClick={onClick}
      position='relative'
      px={isActive ? 4 : 6}
      color={color}
      fontWeight='semibold'
      bg={bg}
      borderTopRadius='md'
      borderBottomRadius={variant === 'secondary' ? 'md' : 'none'}
      borderRight={borderRight}
    >
      {children}
      {
        activeTab === value && variant !== 'secondary' && (
          <Box
            position='absolute'
            bottom={0}
            left={0}
            right={0}
            height='0.8px'
            bg='linear-gradient(to right, #406771, #B35661, #B34417, #8A29E7, #CCA2F5)'
          />
        )
      }
    </Tabs.Trigger >
  )
};