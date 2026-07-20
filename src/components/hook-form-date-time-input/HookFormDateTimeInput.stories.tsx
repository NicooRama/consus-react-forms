import type { Meta, StoryObj, Decorator } from '@storybook/react'
import { FormProvider, useForm } from 'react-hook-form'
import type { ReactNode } from 'react'

import { HookFormDateTimeInput } from './HookFormDateTimeInput'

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
  title: 'Hook Form/HookFormDateTimeInput',
  component: HookFormDateTimeInput,
  decorators: [withForm({ date: null, time: null })],
} satisfies Meta<typeof HookFormDateTimeInput>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    name: 'date',
    label: 'Fecha y hora',
  },
}

export const WithSeparateTimeField: Story = {
  args: {
    name: 'date',
    timeName: 'time',
    label: 'Fecha y hora',
  },
}
