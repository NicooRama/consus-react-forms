import type { Meta, StoryObj } from '@storybook/react-vite'
import { FormProvider, useForm } from 'react-hook-form'
import { Text } from '@consus/react-ui'

import { HookFormArrayCards } from './HookFormArrayCards'
import { HookFormInput } from '../../hook-form-input/HookFormInput'
import { SubmitButton } from '../../submit-button/SubmitButton'

interface ConfigItem {
  name: string
  description: string
}

const HookFormDecorator = (Story: () => React.ReactElement) => {
  const methods = useForm({ defaultValues: { items: [] as ConfigItem[] }, mode: 'onSubmit' })
  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit((values) => console.log(values))}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Story />
          <SubmitButton>Aceptar</SubmitButton>
        </div>
      </form>
    </FormProvider>
  )
}

const meta = {
  title: 'Hook Form Array/HookFormArrayCards',
  component: HookFormArrayCards,
  tags: ['autodocs'],
  decorators: [HookFormDecorator],
} satisfies Meta<typeof HookFormArrayCards<ConfigItem>>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    name: 'items',
    title: 'Configuraciones',
    newItemText: 'Agregar configuracion',
    newItemFn: () => ({ name: '', description: '' }),
    children: ({ index, name }) => (
      <>
        <Text size="sm">Config {index + 1}</Text>
        <HookFormInput name={`${name}.name`} placeholder="Nombre" />
        <HookFormInput name={`${name}.description`} placeholder="Descripcion" />
      </>
    ),
  },
}
