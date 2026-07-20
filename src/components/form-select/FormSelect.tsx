import { Select, type SelectProps } from '@consus/react-ui'

import type { FormControlProps } from '../formControl.props'
import {
  FormControlWrapper,
  type FormControlRenderProps,
} from '../form-control-wrapper/FormControlWrapper'

export interface FormSelectProps<T = unknown>
  extends FormControlProps,
    Omit<SelectProps<T>, 'items' | 'selected' | 'onChange'> {
  options: T[]
}

export const FormSelect = <T,>({
  name,
  label,
  fast,
  options,
  className = '',
  ...props
}: FormSelectProps<T>) => (
  <FormControlWrapper name={name} label={label} className={className} fast={fast}>
    {({ form, field }: FormControlRenderProps) => (
      <Select
        className={'form-input-control'}
        items={options}
        onChange={(selectedValue: T) => {
          form.setFieldValue(name, selectedValue)
        }}
        selected={field.value as T}
        {...props}
      />
    )}
  </FormControlWrapper>
)
