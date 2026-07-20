import type { ComponentProps } from 'react'
import { RichInput } from '@consus/react-ui'

import type { FormControlProps } from '../formControl.props'
import {
  HookFormControlWrapper,
  type HookFormRenderProps,
} from '../hook-form-control-wrapper/HookFormControlWrapper'

export interface HookFormRichInputProps
  extends Omit<FormControlProps, 'fast'>,
    Omit<ComponentProps<typeof RichInput>, 'onChange' | 'initialValue'> {}

export const HookFormRichInput = ({
  name,
  className = '',
  label,
  ...props
}: HookFormRichInputProps) => {
  return (
    <HookFormControlWrapper name={name} label={label} className={className}>
      {({ form, field }: HookFormRenderProps) => (
        <RichInput
          onChange={form.handleChange(name)}
          onBlur={form.handleBlur(name)}
          initialValue={field.value as string}
          {...props}
        />
      )}
    </HookFormControlWrapper>
  )
}
