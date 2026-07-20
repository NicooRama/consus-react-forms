import type { ComponentProps } from 'react'
import { Input } from '@consus/react-ui'

import type { FormControlProps } from '../formControl.props'
import {
  FormControlWrapper,
  type FormControlRenderProps,
} from '../form-control-wrapper/FormControlWrapper'

export interface FormTextAreaProps
  extends FormControlProps,
    Omit<ComponentProps<typeof Input>, 'name' | 'value' | 'onChange' | 'label'> {}

export const FormTextArea = ({
  name,
  className = '',
  label,
  fast,
  changeHandler = (value: string) => value,
  ...props
}: FormTextAreaProps) => {
  const onTextChange =
    (formHandleChange: (value: string) => void) => (value: string) => {
      formHandleChange(changeHandler(value))
    }

  // `rows` is a textarea-only attribute not present on `InputProps`; passing it
  // through a variable avoids the JSX excess-property check while still forwarding it.
  const textareaProps = { tag: 'textarea' as const, rows: 5 }

  return (
    <FormControlWrapper name={name} label={label} className={className} fast={fast}>
      {({ form, field }: FormControlRenderProps) => (
        <Input
          className={'form-input-control'}
          onTextChange={onTextChange(form.handleChange(name))}
          onBlur={form.handleBlur(name)}
          value={field.value as string}
          name={name}
          {...textareaProps}
          {...props}
        />
      )}
    </FormControlWrapper>
  )
}
