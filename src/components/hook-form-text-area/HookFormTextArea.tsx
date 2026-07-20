import type { ComponentProps } from 'react'
import { Input } from '@consus/react-ui'

import type { FormControlProps } from '../formControl.props'
import {
  HookFormControlWrapper,
  type HookFormRenderProps,
} from '../hook-form-control-wrapper/HookFormControlWrapper'

export interface HookFormTextAreaProps
  extends FormControlProps,
    Omit<ComponentProps<typeof Input>, 'name' | 'value' | 'onChange' | 'label'> {}

/** `rows` is a `<textarea>` attribute not present on `InputProps`; typed here so the
 * default carries through without an index signature. */
const defaultTextAreaProps: Partial<ComponentProps<'textarea'>> = { rows: 5 }

export const HookFormTextArea = ({
  name,
  className = '',
  label,
  changeHandler = (value: string) => value,
  ...props
}: HookFormTextAreaProps) => {
  return (
    <HookFormControlWrapper name={name} label={label} className={className} omitDefaultError>
      {({ form, field, errorText }: HookFormRenderProps) => (
        <Input
          className="form-input-control"
          onTextChange={(value: string) => form.handleChange(name)(changeHandler(value))}
          onBlur={form.handleBlur(name)}
          value={field.value as string}
          name={name}
          tag="textarea"
          {...(defaultTextAreaProps as ComponentProps<typeof Input>)}
          errorText={errorText}
          {...props}
        />
      )}
    </HookFormControlWrapper>
  )
}
