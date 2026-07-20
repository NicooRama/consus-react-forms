import type { Meta, StoryObj, Decorator } from '@storybook/react'
import { Formik, Form } from 'formik'

import { FormSelect } from './FormSelect'

const withFormik: Decorator = (Story) => (
  <Formik initialValues={{ test: null }} onSubmit={() => {}}>
    <Form>
      <Story />
    </Form>
  </Formik>
)

const meta = {
  title: 'Form options/FormSelect',
  component: FormSelect,
  tags: ['autodocs'],
  decorators: [withFormik],
} satisfies Meta<typeof FormSelect<string>>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    name: 'test',
    options: ['Test 1', 'Test 2', 'Test 3', 'Test 4', 'Test 5'],
  },
}
