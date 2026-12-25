import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Formik, Form } from 'formik'

import { FormInput } from './FormInput'

/*
 * Sin `ThemeProvider`: desde v5 el theme son custom properties de CSS, así que
 * no hay contexto de React que montar. Lo que se verifica acá es el binding con
 * Formik, no el estilo — los tests corren con `css: false`.
 */
const renderInForm = (initial = { email: '' }) =>
  render(
    <Formik initialValues={initial} onSubmit={() => {}}>
      <Form>
        <FormInput name="email" label="Email" />
      </Form>
    </Formik>,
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
