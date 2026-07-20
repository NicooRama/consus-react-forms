import type { ComponentProps } from 'react'
import { Checkbox } from '@consus/react-ui'

import type { FormControlProps } from '../formControl.props'
import {
  FormControlWrapper,
  type FormControlRenderProps,
} from '../form-control-wrapper/FormControlWrapper'

export interface FormCheckboxProps
  extends FormControlProps,
    Omit<ComponentProps<typeof Checkbox>, 'name' | 'checked' | 'onChange' | 'children'> {}

export const FormCheckbox = ({
  name,
  className = '',
  label,
  fast,
  ...props
}: FormCheckboxProps) => (
  <FormControlWrapper name={name} className={className} fast={fast}>
    {({ form, field }: FormControlRenderProps) => (
      <Checkbox
        checked={field.value as boolean}
        onChange={(checked: boolean) => form.setFieldValue(name, checked)}
        onBlur={form.handleBlur(name)}
        name={name}
        {...props}
      >
        {label}
      </Checkbox>
    )}
  </FormControlWrapper>
)
