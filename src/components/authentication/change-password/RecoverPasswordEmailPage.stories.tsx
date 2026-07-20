import type { Meta, StoryObj } from '@storybook/react-vite'

import { RecoverPasswordEmailPage, recoverPasswordEmailPageDefaultMessages } from './RecoverPasswordEmailPage'

const meta = {
  title: 'Authentication/Change Password/RecoverPasswordEmailPage',
  component: RecoverPasswordEmailPage,
  tags: ['autodocs'],
} satisfies Meta<typeof RecoverPasswordEmailPage>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    messages: recoverPasswordEmailPageDefaultMessages,
    onSubmit: async () => {},
  },
}
