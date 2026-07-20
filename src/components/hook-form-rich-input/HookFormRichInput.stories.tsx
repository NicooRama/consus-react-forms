import type { Meta, StoryObj, Decorator } from '@storybook/react'
import { FormProvider, useForm } from 'react-hook-form'
import type { ReactNode } from 'react'

import { HookFormRichInput } from './HookFormRichInput'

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
  title: 'Hook Form/HookFormRichInput',
  component: HookFormRichInput,
  decorators: [withForm({ test: '<p>Hola</p>' })],
} satisfies Meta<typeof HookFormRichInput>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    name: 'test',
    label: 'Contenido',
  },
}
