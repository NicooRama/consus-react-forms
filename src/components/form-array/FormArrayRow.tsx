import styled from 'styled-components'

import { FormInput, type FormInputProps } from '../form-input/FormInput'
import type { FormArrayButton } from './FormArray'

const Container = styled.div`
  display: flex;
  align-items: center;

  &.form-array-row + .form-array-row {
    margin-top: ${({ theme }) => theme.spacing.xs}px;
  }

  .form-array-add-button,
  .form-array-input {
    margin-right: ${({ theme }) => theme.spacing.xs}px;
  }

  .form-array-input {
    width: 100%;
  }
`

export interface FormArrayRowProps<T = unknown>
  extends Omit<FormInputProps, 'name' | 'value'> {
  value: T
  name: string
  index: number
  AddButton: FormArrayButton
  RemoveButton: FormArrayButton
  placeholder?: string
  className?: string
  fast?: boolean
  'data-testid'?: string
}

export const FormArrayRow = <T,>({
  name,
  index,
  AddButton,
  RemoveButton,
  placeholder = 'Valor',
  className = '',
  fast = true,
  // `value` is owned by Formik and read through the field name; it is accepted
  // for API compatibility but not forwarded to the controlled input.
  value: _value,
  'data-testid': dataTestId,
  ...props
}: FormArrayRowProps<T>) => (
  <Container className={`form-array-row ${className}`} data-testid={dataTestId}>
    <FormInput
      name={name}
      className="form-array-input"
      fast={fast}
      placeholder={`${placeholder} ${index + 1}`}
      {...props}
    />
    <AddButton className="form-array-add-button" />
    <RemoveButton className="form-array-remove-button" />
  </Container>
)
