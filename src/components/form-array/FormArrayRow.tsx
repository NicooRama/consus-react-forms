import { FormInput, type FormInputProps } from '../form-input/FormInput'
import type { FormArrayButton } from './FormArray'
import { cx } from '../../utils/cx'

/**
 * Separación entre filas consecutivas.
 *
 * Va como variante de hermano adyacente y no como `mt-1` fijo porque la primera
 * fila no debe llevar margen: quien renderiza las filas es la función `children`
 * del consumidor, así que el componente no sabe cuál es la primera.
 */
const ROW = 'form-array-row flex items-center [.form-array-row+&]:mt-1'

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
  <div className={cx(ROW, className)} data-testid={dataTestId}>
    <FormInput
      name={name}
      className="form-array-input mr-1 w-full"
      fast={fast}
      placeholder={`${placeholder} ${index + 1}`}
      {...props}
    />
    <AddButton className="form-array-add-button mr-1" />
    <RemoveButton className="form-array-remove-button" />
  </div>
)
