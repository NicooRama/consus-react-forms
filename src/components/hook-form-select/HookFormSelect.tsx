import { Select, type SelectProps } from '@consus/react-ui'

import type { FormControlProps } from '../formControl.props'
import {
  HookFormControlWrapper,
  type HookFormRenderProps,
} from '../hook-form-control-wrapper/HookFormControlWrapper'

export interface HookFormSelectProps<T = unknown>
  extends FormControlProps,
    Omit<SelectProps<T>, 'items' | 'selected' | 'onChange'> {
  options: T[]
}

export const HookFormSelect = <T,>({
  name,
  label,
  options,
  className = '',
  ...props
}: HookFormSelectProps<T>) => {
  return (
    <HookFormControlWrapper name={name} label={label} className={className}>
      {({ form, field }: HookFormRenderProps) => (
        <Select<T>
          className="form-input-control"
          items={options}
          onChange={(selectedValue) => form.setFieldValue(name, selectedValue)}
          selected={field.value as T}
          {...props}
        />
      )}
    </HookFormControlWrapper>
  )
}
