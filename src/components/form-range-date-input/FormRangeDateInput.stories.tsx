import type { Meta, StoryObj, Decorator } from '@storybook/react'
import { Formik, Form } from 'formik'

import { FormRangeDateInput } from './FormRangeDateInput'

const withFormik: Decorator = (Story) => (
  <Formik initialValues={{ startDate: null, endDate: null }} onSubmit={() => {}}>
    <Form>
      <Story />
    </Form>
  </Formik>
)

const meta = {
  title: 'Dates/FormRangeDateInput',
  component: FormRangeDateInput,
  tags: ['autodocs'],
  decorators: [withFormik],
} satisfies Meta<typeof FormRangeDateInput>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {},
}
