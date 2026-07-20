import type { Meta, StoryObj } from '@storybook/react-vite'
import { FormProvider, useForm } from 'react-hook-form'
import { IconButton } from '@consus/react-ui'
import { faPlus } from '@fortawesome/free-solid-svg-icons'
import { faTrashAlt } from '@fortawesome/free-regular-svg-icons'

import { HookFormArrayRow } from './HookFormArrayRow'

const HookFormDecorator = (Story: () => React.ReactElement) => {
  const methods = useForm({ defaultValues: { items: [''] }, mode: 'onSubmit' })
  return (
    <FormProvider {...methods}>
      <form>
        <Story />
      </form>
    </FormProvider>
  )
}

const meta = {
  title: 'Hook Form Array/HookFormArrayRow',
  component: HookFormArrayRow,
  tags: ['autodocs'],
  decorators: [HookFormDecorator],
} satisfies Meta<typeof HookFormArrayRow>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    name: 'items.0',
    index: 0,
    value: '',
    AddButton: ({ className }) => (
      <IconButton
        className={className}
        circle
        color="success.dark"
        icon={faPlus}
        onClick={() => console.log('insert(index + 1, onNewElement())')}
        variant="secondary"
      />
    ),
    RemoveButton: ({ className }) => (
      <IconButton
        className={className}
        circle
        color="error.normal"
        icon={faTrashAlt}
        onClick={() => console.log('remove(index)')}
        variant="secondary"
      />
    ),
  },
}
