import type { Meta, StoryObj, Decorator } from '@storybook/react'
import { Formik, Form } from 'formik'

import { FormCheckOptionSelector } from './FormCheckOptionSelector'

const withFormik: Decorator = (Story) => (
  <Formik initialValues={{ test: [] as string[] }} onSubmit={() => {}}>
    <Form>
      <Story />
    </Form>
  </Formik>
)

const meta = {
  title: 'Form options/FormCheckOptionSelector',
  component: FormCheckOptionSelector,
  tags: ['autodocs'],
  decorators: [withFormik],
} satisfies Meta<typeof FormCheckOptionSelector<string>>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    name: 'test',
    label: 'Options',
    options: ['Option 1', 'Option 2', 'Option 3'],
  },
}
