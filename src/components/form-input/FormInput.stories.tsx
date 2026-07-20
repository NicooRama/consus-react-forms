import type { Meta, StoryObj, Decorator } from '@storybook/react'
import { Formik, Form } from 'formik'

import { FormInput } from './FormInput'

const withFormik: Decorator = (Story) => (
  <Formik initialValues={{ test: '' }} onSubmit={() => {}}>
    <Form>
      <Story />
    </Form>
  </Formik>
)

const meta = {
  title: 'Inputs/FormInput/FormInput',
  component: FormInput,
  tags: ['autodocs'],
  decorators: [withFormik],
} satisfies Meta<typeof FormInput>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    name: 'test',
    label: 'Test field',
  },
}
