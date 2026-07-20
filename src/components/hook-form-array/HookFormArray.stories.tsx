import type { Meta, StoryObj } from '@storybook/react-vite'
import { FormProvider, useForm } from 'react-hook-form'

import { HookFormArray } from './HookFormArray'
import { HookFormArrayRow } from './HookFormArrayRow'
import { SubmitButton } from '../submit-button/SubmitButton'

const HookFormDecorator = (Story: () => React.ReactElement) => {
  const methods = useForm({ defaultValues: { items: [] as string[] }, mode: 'onSubmit' })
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
  title: 'Hook Form Array/HookFormArray',
  component: HookFormArray,
  tags: ['autodocs'],
  decorators: [HookFormDecorator],
} satisfies Meta<typeof HookFormArray>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    name: 'items',
    onNewElement: () => '',
    children: HookFormArrayRow,
  },
}
