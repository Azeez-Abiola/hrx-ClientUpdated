import { createSystem, defaultConfig } from '@chakra-ui/react';

const system = createSystem(defaultConfig, {
  theme: {
    tokens: {
      colors: {
        dark: {
          700: { value: '#475467' },
        },
        gray: {
          700: { value: '#475467' },
        },
      },
    },

    keyframes: {
      'fade-in': {
        from: { opacity: 0 },
        to: { opacity: 1 },
      },
      'fade-out': {
        from: { opacity: 1 },
        to: { opacity: 0 },
      },
    },
  },
});

export default system;
