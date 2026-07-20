import type { Meta, StoryObj } from '@storybook/react-vite'

import { ChangePasswordSuccessPage } from './ChangePasswordSuccessPage'

const meta = {
  title: 'Authentication/Change Password/ChangePasswordSuccessPage',
  component: ChangePasswordSuccessPage,
  tags: ['autodocs'],
} satisfies Meta<typeof ChangePasswordSuccessPage>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    message: '¡Contraseña modificada con exito!',
    title: '¡Exito!',
    buttonText: 'Ingresar',
    onLoginClick: () => console.log('login!'),
  },
}
