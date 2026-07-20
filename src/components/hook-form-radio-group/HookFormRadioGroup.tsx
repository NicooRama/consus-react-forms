import type { ComponentProps } from 'react'
import { RadioButtonGroup } from '@consus/react-ui'

import type { FormControlProps } from '../formControl.props'
import {
  HookFormControlWrapper,
  type HookFormRenderProps,
} from '../hook-form-control-wrapper/HookFormControlWrapper'

export interface HookFormRadioGroupProps<T = unknown>
  extends FormControlProps,
    Omit<ComponentProps<typeof RadioButtonGroup>, 'options' | 'selected' | 'onCheck'> {
  options: T[]
}

export const HookFormRadioGroup = <T,>({
  name,
  label,
  options,
  className = '',
  ...props
}: HookFormRadioGroupProps<T>) => {
  return (
    <HookFormControlWrapper name={name} label={label} className={className}>
      {({ form, field }: HookFormRenderProps) => (
        <RadioButtonGroup<T>
          options={options}
          onCheck={(option) => form.setFieldValue(name, option)}
          selected={field.value as T}
          {...props}
        />
      )}
    </HookFormControlWrapper>
  )
}
