import type { Meta, StoryObj, Decorator } from '@storybook/react'
import { Formik, Form } from 'formik'

import { FormInputImage } from './FormInputImage'

const withFormik: Decorator = (Story) => (
  <Formik initialValues={{ image: { url: '', file: '' } }} onSubmit={() => {}}>
    <Form>
      <Story />
    </Form>
  </Formik>
)

const meta = {
  title: 'Inputs/FormInputImage',
  component: FormInputImage,
  tags: ['autodocs'],
  decorators: [withFormik],
} satisfies Meta<typeof FormInputImage>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {},
}
