import type { Meta, StoryObj, Decorator } from '@storybook/react'
import { FormProvider, useForm } from 'react-hook-form'
import type { ReactNode } from 'react'

import { HookFormCheckOptionsSlider } from './HookFormCheckOptionsSlider'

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
  title: 'Hook Form/HookFormCheckOptionsSlider',
  component: HookFormCheckOptionsSlider,
  decorators: [withForm({ multiTest: [] })],
} satisfies Meta<typeof HookFormCheckOptionsSlider>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    name: 'multiTest',
    label: 'Deslizá y elegí',
    options: ['Uno', 'Dos', 'Tres'],
    render: ({ option, active, onClick }) => (
      <button type="button" onClick={onClick} aria-pressed={active}>
        {String(option)}
      </button>
    ),
  },
}
