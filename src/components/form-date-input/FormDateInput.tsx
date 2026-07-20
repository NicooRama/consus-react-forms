import type { ComponentProps } from 'react'
import { DatePicker } from '@consus/react-ui'

import type { FormControlProps } from '../formControl.props'
import {
  FormControlWrapper,
  type FormControlRenderProps,
} from '../form-control-wrapper/FormControlWrapper'

export interface FormDateInputProps
  extends Omit<FormControlProps, 'changeHandler'>,
    Omit<ComponentProps<typeof DatePicker>, 'selected' | 'onChange' | 'name'> {}

export const FormDateInput = ({
  name,
  label,
  className,
  fast,
  ...props
}: FormDateInputProps) => (
  <FormControlWrapper name={name} label={label} className={className} fast={fast}>
    {({ form, field }: FormControlRenderProps) => (
      <DatePicker
        selected={field.value as Date | null | undefined}
        dateFormat={'dd/MM/yyyy'}
        showTimeSelect={false}
        placeholderText={typeof label === 'string' ? label : undefined}
        inline={false}
        onChange={(date: Date) => form.setFieldValue(name, date)}
        onBlur={() => form.setFieldTouched(field.name, true)}
        {...props}
      />
    )}
  </FormControlWrapper>
)
