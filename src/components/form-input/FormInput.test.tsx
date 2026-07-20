import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ThemeProvider } from 'styled-components'
import { consusTheme } from '@consus/react-ui'
import { Formik, Form } from 'formik'

import { FormInput } from './FormInput'

const renderInForm = (initial = { email: '' }) =>
  render(
    <ThemeProvider theme={consusTheme}>
      <Formik initialValues={initial} onSubmit={() => {}}>
        <Form>
          <FormInput name="email" label="Email" />
        </Form>
      </Formik>
    </ThemeProvider>,
  )

describe('FormInput', () => {
  it('renders a labelled input bound to the Formik field', () => {
    renderInForm()
    expect(screen.getByText('Email')).toBeInTheDocument()
    expect(screen.getByRole('textbox')).toBeInTheDocument()
  })

  it('reflects typed text', async () => {
    renderInForm()
    const input = screen.getByRole('textbox')
    await userEvent.type(input, 'hi@x.com')
    expect(input).toHaveValue('hi@x.com')
  })
})
