import type { ComponentProps } from 'react'
import { CheckOptionsSelector } from '@consus/react-ui'
import type { ComparatorFn, ConsusRender } from '@consus/react-ui'

import type { FormControlProps } from '../formControl.props'
import {
  FormControlWrapper,
  type FormControlRenderProps,
} from '../form-control-wrapper/FormControlWrapper'

export interface FormCheckOptionSelectorProps<T = unknown>
  extends FormControlProps,
    Omit<
      ComponentProps<typeof CheckOptionsSelector>,
      'options' | 'selecteds' | 'onChange' | 'render' | 'comparator'
    > {
  options: T[]
  onChange?: (selecteds: T[]) => void
  render?: ConsusRender<T>
  comparator?: ComparatorFn<T>
}

export const FormCheckOptionSelector = <T,>({
  name,
  label,
  options,
  onChange,
  className = '',
  fast,
  children,
  ...props
}: FormCheckOptionSelectorProps<T>) => {
  const handleChange =
    (setFieldValue: FormControlRenderProps['form']['setFieldValue']) =>
    (selecteds: T[]) => {
      setFieldValue(name, selecteds)
    }

  return (
    <FormControlWrapper name={name} label={label} className={className} fast={fast}>
      {({ form, field }: FormControlRenderProps) => (
        <CheckOptionsSelector
          options={options}
          onChange={onChange ?? handleChange(form.setFieldValue)}
          selecteds={field.value as T[]}
          {...props}
        >
          {children}
        </CheckOptionsSelector>
      )}
    </FormControlWrapper>
  )
}
