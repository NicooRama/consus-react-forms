import { useEffect } from 'react'
import type { Meta, StoryObj, Decorator } from '@storybook/react'
import { Formik, Form, useFormikContext } from 'formik'

import { SubmitButton } from './SubmitButton'

const withFormik: Decorator = (Story) => (
  <Formik initialValues={{}} onSubmit={() => {}}>
    <Form>
      <Story />
    </Form>
  </Formik>
)

// Submits on mount against a never-resolving handler so the loader stays visible.
const AutoSubmit = () => {
  const { submitForm } = useFormikContext()
  useEffect(() => {
    submitForm()
  }, [submitForm])
  return null
}

const withSubmittingFormik: Decorator = (Story) => (
  <Formik initialValues={{}} onSubmit={() => new Promise((resolve) => {
    // Simulate a delay of 5 seconds
    setTimeout(() => {
      // Do nothing
      resolve(void 0);
    }, 3000);
  })}>
    <Form>
      <AutoSubmit />
      <Story />
    </Form>
  </Formik>
)

const meta = {
  title: 'Buttons/SubmitButton',
  component: SubmitButton,
  tags: ['autodocs'],
  decorators: [withFormik],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
} satisfies Meta<typeof SubmitButton>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
}

export const CustomLabel: Story = {
  args: {
    children: 'Enviar formulario',
  },
}

export const Submitting: Story = {
  args: {
    children: 'Enviar formulario',
  },
  decorators: [withSubmittingFormik],
}

export const WithLoader: Story = {
  args: {
    children: 'Enviar formulario',
    withLoader: true,
  },
  decorators: [withSubmittingFormik],
}
