import type { ComponentProps, ReactElement } from 'react'
import { RadioOptionsSlider } from '@consus/react-ui'
import type { ComparatorFn, OptionsSliderRender } from '@consus/react-ui'

import type { FormControlProps } from '../formControl.props'
import {
  FormControlWrapper,
  type FormControlRenderProps,
} from '../form-control-wrapper/FormControlWrapper'

export interface FormRadioOptionsSliderProps<T = unknown>
  extends FormControlProps,
    Omit<
      ComponentProps<typeof RadioOptionsSlider>,
      'options' | 'selected' | 'onChange' | 'render' | 'comparator'
    > {
  options: T[]
  render: (params: OptionsSliderRender<T>) => ReactElement
  comparator?: ComparatorFn<T>
}

export const FormRadioOptionsSlider = <T,>({
  name,
  label,
  options,
  className = '',
  render,
  fast,
  ...props
}: FormRadioOptionsSliderProps<T>) => (
  <FormControlWrapper name={name} label={label} className={className} fast={fast}>
    {({ form, field }: FormControlRenderProps) => (
      <RadioOptionsSlider
        options={options}
        onChange={(option: T | undefined) => form.setFieldValue(name, option)}
        selected={field.value as T}
        render={render}
        {...props}
      />
    )}
  </FormControlWrapper>
)
