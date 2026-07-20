import type { Meta, StoryObj, Decorator } from '@storybook/react'
import { FormProvider, useForm } from 'react-hook-form'
import type { ReactNode } from 'react'

import { HookFormRadioGroup } from './HookFormRadioGroup'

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
  title: 'Hook Form/HookFormRadioGroup',
  component: HookFormRadioGroup,
  decorators: [withForm({ test: null })],
} satisfies Meta<typeof HookFormRadioGroup>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    name: 'test',
    label: 'Elegí una opción',
    options: ['Uno', 'Dos', 'Tres'],
  },
}
