import type { ComponentProps } from 'react'
import { RadioButtonGroup } from '@consus/react-ui'
import type { ConsusRender } from '@consus/react-ui'

import type { FormControlProps } from '../formControl.props'
import {
  FormControlWrapper,
  type FormControlRenderProps,
} from '../form-control-wrapper/FormControlWrapper'

export interface FormRadioGroupProps<T = unknown>
  extends FormControlProps,
    Omit<
      ComponentProps<typeof RadioButtonGroup>,
      'options' | 'selected' | 'onCheck' | 'render' | 'comparator'
    > {
  options: T[]
  render?: ConsusRender<T>
  comparator?: (option: T) => boolean
}

export const FormRadioGroup = <T,>({
  name,
  label,
  options,
  className = '',
  fast,
  ...props
}: FormRadioGroupProps<T>) => (
  <FormControlWrapper name={name} label={label} className={className} fast={fast}>
    {({ form, field }: FormControlRenderProps) => (
      <RadioButtonGroup
        options={options}
        onCheck={(option: T) => form.setFieldValue(name, option)}
        selected={field.value as T}
        {...props}
      />
    )}
  </FormControlWrapper>
)
