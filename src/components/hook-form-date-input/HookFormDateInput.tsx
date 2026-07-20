import type { ComponentProps } from 'react'
import { useFormContext } from 'react-hook-form'
import { DatePicker } from '@consus/react-ui'

import type { FormControlProps } from '../formControl.props'
import {
  HookFormControlWrapper,
  type HookFormRenderProps,
} from '../hook-form-control-wrapper/HookFormControlWrapper'

export interface HookFormDateInputProps
  extends FormControlProps,
    Omit<ComponentProps<typeof DatePicker>, 'onChange' | 'selected' | 'name'> {}

export const HookFormDateInput = ({
  name,
  label,
  className,
  ...props
}: HookFormDateInputProps) => {
  const { setValue } = useFormContext()

  const handleChange = (date: Date) => {
    setValue(name, date, { shouldDirty: true, shouldTouch: true })
  }

  return (
    <HookFormControlWrapper name={name} label={label} className={className}>
      {({ form, field }: HookFormRenderProps) => (
        <DatePicker
          selected={field.value as Date | null}
          dateFormat="dd/MM/yyyy"
          showTimeSelect={false}
          placeholderText={typeof label === 'string' ? label : undefined}
          inline={false}
          onChange={handleChange}
          onBlur={() => form.setFieldTouched(field.name, true)}
          {...props}
        />
      )}
    </HookFormControlWrapper>
  )
}
