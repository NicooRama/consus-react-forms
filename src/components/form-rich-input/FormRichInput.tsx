import { RichInput, type RichInputProps } from '@consus/react-ui'

import type { FormControlProps } from '../formControl.props'
import {
  FormControlWrapper,
  type FormControlRenderProps,
} from '../form-control-wrapper/FormControlWrapper'

export interface FormRichInputProps
  extends Omit<FormControlProps, 'fast'>,
    Omit<RichInputProps, 'onChange' | 'initialValue'> {}

export const FormRichInput = ({
  name,
  className = '',
  label,
  ...props
}: FormRichInputProps) => (
  <FormControlWrapper name={name} label={label} className={className}>
    {({ form, field }: FormControlRenderProps) => (
      <RichInput
        onChange={form.handleChange(name)}
        onBlur={form.handleBlur(name)}
        initialValue={field.value as string}
        {...props}
      />
    )}
  </FormControlWrapper>
)
