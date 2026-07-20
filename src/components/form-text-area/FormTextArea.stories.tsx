import type { Meta, StoryObj, Decorator } from '@storybook/react'
import { Formik, Form } from 'formik'

import { FormTextArea } from './FormTextArea'

const withFormik: Decorator = (Story) => (
  <Formik initialValues={{ test: '' }} onSubmit={() => {}}>
    <Form>
      <Story />
    </Form>
  </Formik>
)

const meta = {
  title: 'Inputs/FormTextArea',
  component: FormTextArea,
  tags: ['autodocs'],
  decorators: [withFormik],
} satisfies Meta<typeof FormTextArea>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    name: 'test',
    label: 'Description',
  },
}
