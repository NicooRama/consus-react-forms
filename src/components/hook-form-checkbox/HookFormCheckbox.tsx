import type { ComponentProps } from 'react'
import { Checkbox } from '@consus/react-ui'

import type { FormControlProps } from '../formControl.props'
import {
  HookFormControlWrapper,
  type HookFormRenderProps,
} from '../hook-form-control-wrapper/HookFormControlWrapper'

export interface HookFormCheckboxProps
  extends FormControlProps,
    Omit<ComponentProps<typeof Checkbox>, 'name' | 'checked' | 'onChange' | 'children'> {}

export const HookFormCheckbox = ({
  name,
  className = '',
  label,
  ...props
}: HookFormCheckboxProps) => {
  return (
    <HookFormControlWrapper name={name} className={className}>
      {({ form, field }: HookFormRenderProps) => (
        <Checkbox
          checked={!!field.value}
          onChange={(checked: boolean) => form.setFieldValue(name, checked)}
          onBlur={form.handleBlur(name)}
          name={name}
          {...props}
        >
          {label}
        </Checkbox>
      )}
    </HookFormControlWrapper>
  )
}
