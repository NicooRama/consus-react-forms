import type { Preview } from '@storybook/react-vite'
import React from 'react'
import { ThemeProvider } from 'styled-components'
import { ConsusGlobalStyles, consusTheme } from '@consus/react-ui'

import { ConsusFormGlobalStyles } from '../src/components/ConsusFormGlobalStyles'

const preview: Preview = {
  parameters: {
    controls: { matchers: { color: /(background|color)$/i, date: /Date$/i } },
  },
  decorators: [
    (Story) => (
      <ThemeProvider theme={consusTheme}>
        <ConsusGlobalStyles />
        <ConsusFormGlobalStyles />
        <div style={{ maxWidth: 480 }}>
          <Story />
        </div>
      </ThemeProvider>
    ),
  ],
}

export default preview
