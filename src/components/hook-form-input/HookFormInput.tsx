import type { ComponentProps } from 'react'
import { Input } from '@consus/react-ui'

import type { FormControlProps } from '../formControl.props'
import {
  HookFormControlWrapper,
  type HookFormRenderProps,
} from '../hook-form-control-wrapper/HookFormControlWrapper'

export interface HookFormInputProps
  extends FormControlProps,
    Omit<ComponentProps<typeof Input>, 'name' | 'value' | 'onChange' | 'label'> {}

export const HookFormInput = ({
  name,
  className = '',
  label,
  changeHandler = (value: string) => value,
  ...props
}: HookFormInputProps) => {
  return (
    <HookFormControlWrapper name={name} label={label} className={className} omitDefaultError>
      {({ form, field, errorText }: HookFormRenderProps) => (
        <Input
          className="form-input-control"
          onTextChange={(value: string) => form.handleChange(name)(changeHandler(value))}
          onBlur={form.handleBlur(name)}
          value={field.value as string}
          name={name}
          errorText={errorText}
          {...props}
        />
      )}
    </HookFormControlWrapper>
  )
}
