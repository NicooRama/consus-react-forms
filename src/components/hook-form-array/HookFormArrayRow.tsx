import { HookFormInput, type HookFormInputProps } from '../hook-form-input/HookFormInput'
import type { HookFormArrayButton } from './HookFormArray'
import { cx } from '../../utils/cx'

/**
 * Separación entre filas consecutivas.
 *
 * Va como variante de hermano adyacente y no como `mt-1` fijo porque la primera
 * fila no debe llevar margen: quien renderiza las filas es la función `children`
 * del consumidor, así que el componente no sabe cuál es la primera.
 */
const ROW = 'form-array-row flex items-center [.form-array-row+&]:mt-1'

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
  <div className={cx(ROW, className)} data-testid={dataTestId}>
    <HookFormInput
      name={name}
      className="form-array-input mr-1 w-full"
      placeholder={`${placeholder} ${index + 1}`}
      {...props}
    />
    <AddButton className="form-array-add-button mr-1" />
    <RemoveButton className="form-array-remove-button" />
  </div>
)
