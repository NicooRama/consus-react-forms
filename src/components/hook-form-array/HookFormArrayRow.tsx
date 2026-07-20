import styled from 'styled-components'

import { HookFormInput, type HookFormInputProps } from '../hook-form-input/HookFormInput'
import type { HookFormArrayButton } from './HookFormArray'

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

export interface HookFormArrayRowProps<T = unknown>
  extends Omit<HookFormInputProps, 'name' | 'value'> {
  value: T
  name: string
  index: number
  AddButton: HookFormArrayButton
  RemoveButton: HookFormArrayButton
  placeholder?: string
  className?: string
  'data-testid'?: string
}

export const HookFormArrayRow = <T,>({
  name,
  index,
  AddButton,
  RemoveButton,
  placeholder = 'Valor',
  className = '',
  // `value` is owned by react-hook-form and read through the field name; it is
  // accepted for API compatibility but not forwarded to the controlled input.
  value: _value,
  'data-testid': dataTestId,
  ...props
}: HookFormArrayRowProps<T>) => (
  <Container className={`form-array-row ${className}`} data-testid={dataTestId}>
    <HookFormInput
      name={name}
      className="form-array-input"
      placeholder={`${placeholder} ${index + 1}`}
      {...props}
    />
    <AddButton className="form-array-add-button" />
    <RemoveButton className="form-array-remove-button" />
  </Container>
)
