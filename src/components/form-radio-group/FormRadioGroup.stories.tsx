import type { Meta, StoryObj, Decorator } from '@storybook/react'
import { Formik, Form } from 'formik'

import { FormRadioGroup } from './FormRadioGroup'

const withFormik: Decorator = (Story) => (
  <Formik initialValues={{ test: '' }} onSubmit={() => {}}>
    <Form>
      <Story />
    </Form>
  </Formik>
)

const meta = {
  title: 'Form options/FormRadioGroup/FormRadioGroup',
  component: FormRadioGroup,
  tags: ['autodocs'],
  decorators: [withFormik],
} satisfies Meta<typeof FormRadioGroup<string>>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    name: 'test',
    label: 'Choose one',
    options: ['One', 'Two', 'Three'],
  },
}
