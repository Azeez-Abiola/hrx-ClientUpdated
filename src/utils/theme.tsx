import { createSystem, defaultConfig } from "@chakra-ui/react"

const system = createSystem(defaultConfig, {
  theme: {
    tokens: {
      colors: {
        dark: {
          700: { value: "#475467" },
        },
      },
    },
  },
})

export default system
