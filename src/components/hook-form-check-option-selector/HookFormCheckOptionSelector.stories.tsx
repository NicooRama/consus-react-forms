import type { Meta, StoryObj, Decorator } from '@storybook/react'
import { FormProvider, useForm } from 'react-hook-form'
import type { ReactNode } from 'react'

import { HookFormCheckOptionSelector } from './HookFormCheckOptionSelector'

const FormHost = ({
  children,
  defaultValues = {},
}: {
  children: ReactNode
  defaultValues?: Record<string, unknown>
}) => {
  const methods = useForm({ defaultValues, mode: 'onSubmit' })
  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(() => undefined)}>{children}</form>
    </FormProvider>
  )
}

const withForm =
  (defaultValues: Record<string, unknown>): Decorator =>
  (Story) => (
    <FormHost defaultValues={defaultValues}>
      <Story />
    </FormHost>
  )

const meta = {
  title: 'Hook Form/HookFormCheckOptionSelector',
  component: HookFormCheckOptionSelector,
  decorators: [withForm({ multiTest: [] })],
} satisfies Meta<typeof HookFormCheckOptionSelector>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    name: 'multiTest',
    label: 'Elegí varias opciones',
    options: ['Uno', 'Dos', 'Tres'],
  },
}
