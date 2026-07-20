import type { Meta, StoryObj } from '@storybook/react-vite'
import { Form, Formik } from 'formik'
import { IconButton } from '@consus/react-ui'
import { faPlus } from '@fortawesome/free-solid-svg-icons'
import { faTrashAlt } from '@fortawesome/free-regular-svg-icons'

import { FormArrayRow } from './FormArrayRow'

const FormikDecorator = (Story: () => React.ReactElement) => (
  <Formik initialValues={{ items: [''] }} onSubmit={(values) => console.log(values)}>
    <Form>
      <Story />
    </Form>
  </Formik>
)

const meta = {
  title: 'Form Array/FormArrayRow',
  component: FormArrayRow,
  tags: ['autodocs'],
  decorators: [FormikDecorator],
} satisfies Meta<typeof FormArrayRow>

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
        color="success.dark"
        icon={faPlus}
        onClick={() => console.log('insert(index + 1, onNewElement())')}
        variant="secondary"
      />
    ),
    RemoveButton: ({ className }) => (
      <IconButton
        className={className}
        color="error.normal"
        icon={faTrashAlt}
        onClick={() => console.log('remove(index)')}
        variant="secondary"
      />
    ),
  },
}
