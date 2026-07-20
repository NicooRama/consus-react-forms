import type { Meta, StoryObj, Decorator } from '@storybook/react'
import { Formik, Form } from 'formik'

import { FormDateInput } from './FormDateInput'

const withFormik: Decorator = (Story) => (
  <Formik initialValues={{ date: null }} onSubmit={() => {}}>
    <Form>
      <Story />
    </Form>
  </Formik>
)

const meta = {
  title: 'Dates/FormDateInput',
  component: FormDateInput,
  tags: ['autodocs'],
  decorators: [withFormik],
} satisfies Meta<typeof FormDateInput>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    name: 'date',
    label: 'Fecha',
  },
}
