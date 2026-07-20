import type { Meta, StoryObj, Decorator } from '@storybook/react'
import { Formik, Form } from 'formik'

import { FormRichInput } from './FormRichInput'

const withFormik: Decorator = (Story) => (
  <Formik initialValues={{ content: '' }} onSubmit={() => {}}>
    <Form>
      <Story />
    </Form>
  </Formik>
)

const meta = {
  title: 'Inputs/FormRichInput/FormRichInput',
  component: FormRichInput,
  tags: ['autodocs'],
  decorators: [withFormik],
} satisfies Meta<typeof FormRichInput>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    name: 'content',
    label: 'Content',
  },
}
