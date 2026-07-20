import type { Meta, StoryObj, Decorator } from '@storybook/react'
import { Formik, Form } from 'formik'

import { FormRadioOptionsSlider } from './FormRadioOptionsSlider'

const withFormik: Decorator = (Story) => (
  <Formik initialValues={{ test: '' }} onSubmit={() => {}}>
    <Form>
      <Story />
    </Form>
  </Formik>
)

const meta = {
  title: 'Sliders/FormRadioOptionsSlider',
  component: FormRadioOptionsSlider,
  tags: ['autodocs'],
  decorators: [withFormik],
} satisfies Meta<typeof FormRadioOptionsSlider<string>>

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
