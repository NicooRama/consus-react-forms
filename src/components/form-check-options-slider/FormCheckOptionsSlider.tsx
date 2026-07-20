import type { ComponentProps, ReactElement } from 'react'
import { CheckOptionsSlider } from '@consus/react-ui'
import type { ComparatorFn, OptionsSliderRender } from '@consus/react-ui'

import type { FormControlProps } from '../formControl.props'
import {
  FormControlWrapper,
  type FormControlRenderProps,
} from '../form-control-wrapper/FormControlWrapper'

export interface FormCheckOptionsSliderProps<T = unknown>
  extends FormControlProps,
    Omit<
      ComponentProps<typeof CheckOptionsSlider>,
      'options' | 'selecteds' | 'onChange' | 'render' | 'comparator'
    > {
  options: T[]
  render: (params: OptionsSliderRender<T>) => ReactElement
  onChange?: (selecteds: T[]) => void
  comparator?: ComparatorFn<T>
}

export const FormCheckOptionsSlider = <T,>({
  name,
  label,
  options,
  onChange,
  className = '',
  render,
  fast,
  ...props
}: FormCheckOptionsSliderProps<T>) => {
  const handleChange =
    (setFieldValue: FormControlRenderProps['form']['setFieldValue']) =>
    (selecteds: T[]) => {
      setFieldValue(name, selecteds)
    }

  return (
    <FormControlWrapper name={name} label={label} className={className} fast={fast}>
      {({ form, field }: FormControlRenderProps) => (
        <CheckOptionsSlider
          options={options}
          onChange={onChange ?? handleChange(form.setFieldValue)}
          selecteds={field.value as T[]}
          render={render}
          {...props}
        />
      )}
    </FormControlWrapper>
  )
}
