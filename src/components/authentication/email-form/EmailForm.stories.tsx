import type { Meta, StoryObj } from '@storybook/react-vite'

import { EmailForm } from './EmailForm'

const meta = {
  title: 'Authentication/EmailForm',
  component: EmailForm,
  tags: ['autodocs'],
} satisfies Meta<typeof EmailForm>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    messages: {
      title: 'Ingresa tu correo electrónico',
      mail: {
        error: {
          empty: 'Ingrese una dirección de correo electrónico',
        },
        label: 'Correo electrónico',
      },
      button: 'Aceptar',
    },
    onSubmit: async () => {},
  },
}
