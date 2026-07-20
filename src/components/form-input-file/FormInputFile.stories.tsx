import type { Meta, StoryObj, Decorator } from '@storybook/react'
import { Formik, Form } from 'formik'

import { FormInputFile } from './FormInputFile'

const withFormik: Decorator = (Story) => (
  <Formik initialValues={{ file: '' }} onSubmit={() => {}}>
    <Form>
      <Story />
    </Form>
  </Formik>
)

const meta = {
  title: 'Inputs/FormInputFile',
  component: FormInputFile,
  tags: ['autodocs'],
  decorators: [withFormik],
} satisfies Meta<typeof FormInputFile>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    name: 'file',
    label: 'Subir archivo',
  },
}
