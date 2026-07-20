import type { Meta, StoryObj } from '@storybook/react-vite'
import { Form, Formik } from 'formik'

import { FormArray } from './FormArray'
import { FormArrayRow } from './FormArrayRow'
import { SubmitButton } from '../submit-button/SubmitButton'

const FormikDecorator = (Story: () => React.ReactElement) => (
  <Formik initialValues={{ items: [] as string[] }} onSubmit={(values) => console.log(values)}>
    <Form>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Story />
        <SubmitButton>Aceptar</SubmitButton>
      </div>
    </Form>
  </Formik>
)

const meta = {
  title: 'Form Array/FormArray',
  component: FormArray,
  tags: ['autodocs'],
  decorators: [FormikDecorator],
} satisfies Meta<typeof FormArray>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    name: 'items',
    onNewElement: () => '',
    children: FormArrayRow,
  },
}
