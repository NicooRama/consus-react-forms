import type { Meta, StoryObj } from '@storybook/react-vite'
import { MemoryRouter } from 'react-router-dom'

import { SignUpForm, defaultSingUpMessages } from './SignUpForm'

const meta = {
  title: 'Authentication/SignUpForm',
  component: SignUpForm,
  tags: ['autodocs'],
  decorators: [(Story) => <MemoryRouter><Story /></MemoryRouter>],
} satisfies Meta<typeof SignUpForm>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    messages: defaultSingUpMessages,
    onSubmit: async () => {},
  },
}
