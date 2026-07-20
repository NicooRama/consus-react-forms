import type { Meta, StoryObj, Decorator } from '@storybook/react'
import { Formik, Form } from 'formik'

import { FormCheckOptionsSlider } from './FormCheckOptionsSlider'

const withFormik: Decorator = (Story) => (
  <Formik initialValues={{ test: [] as string[] }} onSubmit={() => {}}>
    <Form>
      <Story />
    </Form>
  </Formik>
)

const meta = {
  title: 'Sliders/FormCheckOptionsSlider',
  component: FormCheckOptionsSlider,
  tags: ['autodocs'],
  decorators: [withFormik],
} satisfies Meta<typeof FormCheckOptionsSlider<string>>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    name: 'test',
    label: 'Options',
    options: ['One', 'Two', 'Three'],
    render: ({ option, active, onClick }) => (
      <button type="button" onClick={onClick} aria-pressed={active}>
        {String(option)}
      </button>
    ),
  },
}
