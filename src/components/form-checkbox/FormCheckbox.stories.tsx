import type { Meta, StoryObj, Decorator } from '@storybook/react'
import { Formik, Form } from 'formik'

import { FormCheckbox } from './FormCheckbox'

const withFormik: Decorator = (Story) => (
  <Formik initialValues={{ test: false }} onSubmit={() => {}}>
    <Form>
      <Story />
    </Form>
  </Formik>
)

const meta = {
  title: 'Form options/FormCheckbox',
  component: FormCheckbox,
  tags: ['autodocs'],
  decorators: [withFormik],
} satisfies Meta<typeof FormCheckbox>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    name: 'test',
    label: 'Accept terms',
  },
}
