import { addDecorator } from '@storybook/react';
import { withThemes } from '@react-theming/storybook-addon';
import {ThemeProvider} from "@emotion/react";
import {testTheme} from "../src/utils/test.utils";
import {ConsusFormGlobalStyles} from "../src/components/ConsusFormGlobalStyles";
import {ConsusGlobalStyles} from '@consus/react-ui-v2';

export const parameters = {
  actions: { argTypesRegex: "^on[A-Z].*" },
  controls: {
    matchers: {
      color: /(background|color)$/i,
      date: /Date$/,
      text: /(children|label)$/i,
      func: /^on.*/,
    },
  },
}

// pass ThemeProvider and array of your themes to decorator
addDecorator(withThemes(ThemeProvider, [testTheme]));
addDecorator(    (Story) => (
    <div>
      <ThemeProvider theme={testTheme}>
          <ConsusGlobalStyles />
        <ConsusFormGlobalStyles />
          <Story />
      </ThemeProvider>
    </div>
),)
