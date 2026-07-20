import type { Meta, StoryObj, Decorator } from '@storybook/react'
import { Formik, Form } from 'formik'

import { FormTypeahead } from './FormTypeahead'

const withFormik: Decorator = (Story) => (
  <Formik initialValues={{ test: null }} onSubmit={() => {}}>
    <Form>
      <Story />
    </Form>
  </Formik>
)

const meta = {
  title: 'Inputs/FormTypeahead',
  component: FormTypeahead,
  tags: ['autodocs'],
  decorators: [withFormik],
} satisfies Meta<typeof FormTypeahead<string>>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    name: 'test',
    label: 'Search',
    options: ['Apple', 'Banana', 'Cherry'],
    render: (option) => String(option),
  },
}
