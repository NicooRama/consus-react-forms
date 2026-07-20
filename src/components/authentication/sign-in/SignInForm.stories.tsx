import type { Meta, StoryObj } from '@storybook/react-vite'
import { MemoryRouter } from 'react-router-dom'

import { SignInForm, signInFormDefaultMessages } from './SignInForm'

const meta = {
  title: 'Authentication/SignInForm',
  component: SignInForm,
  tags: ['autodocs'],
  decorators: [(Story) => <MemoryRouter><Story /></MemoryRouter>],
} satisfies Meta<typeof SignInForm>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    messages: signInFormDefaultMessages,
    recoverPasswordLink: '/cuenta/recuperar-contrasena',
    activateAccountLink: '/cuenta/reenviar-activacion',
    onSubmit: async () => {},
  },
}
