import type { Meta, StoryObj } from '@storybook/react-vite'

import { PasswordForm, passwordFormDefaultMessages } from './PasswordForm'

const meta = {
  title: 'Authentication/PasswordForm',
  component: PasswordForm,
  tags: ['autodocs'],
} satisfies Meta<typeof PasswordForm>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    name: 'test',
    messages: passwordFormDefaultMessages,
    onSubmit: async () => {},
  },
}
