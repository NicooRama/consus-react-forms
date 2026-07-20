import type { ComponentProps, ReactNode } from 'react'
import { CheckOptionsSelector } from '@consus/react-ui'

import type { FormControlProps } from '../formControl.props'
import {
  HookFormControlWrapper,
  type HookFormRenderProps,
} from '../hook-form-control-wrapper/HookFormControlWrapper'

export interface HookFormCheckOptionSelectorProps<T = unknown>
  extends FormControlProps,
    Omit<ComponentProps<typeof CheckOptionsSelector>, 'options' | 'selecteds' | 'onChange' | 'children'> {
  options: T[]
  children?: ReactNode
  onChange?: (selecteds: T[]) => void
}

export const HookFormCheckOptionSelector = <T,>({
  name,
  label,
  options,
  onChange,
  className = '',
  children,
  ...props
}: HookFormCheckOptionSelectorProps<T>) => {
  return (
    <HookFormControlWrapper name={name} label={label} className={className}>
      {({ form, field }: HookFormRenderProps) => (
        <CheckOptionsSelector<T>
          options={options}
          onChange={onChange ?? ((selecteds) => form.setFieldValue(name, selecteds))}
          selecteds={field.value as T[]}
          {...props}
        >
          {children}
        </CheckOptionsSelector>
      )}
    </HookFormControlWrapper>
  )
}
