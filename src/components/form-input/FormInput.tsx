import type { ComponentProps } from 'react'
import { Input } from '@consus/react-ui'

import type { FormControlProps } from '../formControl.props'
import {
  FormControlWrapper,
  type FormControlRenderProps,
} from '../form-control-wrapper/FormControlWrapper'

export interface FormInputProps
  extends FormControlProps,
    Omit<ComponentProps<typeof Input>, 'name' | 'value' | 'onChange' | 'label'> {}

export const FormInput = ({
  name,
  className = '',
  label,
  fast,
  changeHandler = (value: string) => value,
  ...props
}: FormInputProps) => {
  const onTextChange =
    (formHandleChange: (value: string) => void) => (value: string) => {
      formHandleChange(changeHandler(value))
    }

  return (
    <FormControlWrapper name={name} label={label} className={className} fast={fast}>
      {({ form, field }: FormControlRenderProps) => (
        <Input
          className={'form-input-control'}
          onTextChange={onTextChange(form.handleChange(name))}
          onBlur={form.handleBlur(name)}
          value={field.value as string}
          name={name}
          {...props}
        />
      )}
    </FormControlWrapper>
  )
}
