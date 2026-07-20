import type { Meta, StoryObj, Decorator } from '@storybook/react'
import { Formik, Form } from 'formik'

import { FormDateTimeInput } from './FormDateTimeInput'

const withFormik: Decorator = (Story) => (
  <Formik initialValues={{ date: null }} onSubmit={() => {}}>
    <Form>
      <Story />
    </Form>
  </Formik>
)

const meta = {
  title: 'Dates/FormDateTimeInput',
  component: FormDateTimeInput,
  tags: ['autodocs'],
  decorators: [withFormik],
} satisfies Meta<typeof FormDateTimeInput>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    name: 'date',
    label: 'Fecha y hora',
  },
}
