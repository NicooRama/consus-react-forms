import type { ReactElement } from 'react'
import { CheckOptionsSlider, type OptionsSliderRender } from '@consus/react-ui'

import type { FormControlProps } from '../formControl.props'
import {
  HookFormControlWrapper,
  type HookFormRenderProps,
} from '../hook-form-control-wrapper/HookFormControlWrapper'

export interface HookFormCheckOptionsSliderProps<T = unknown> extends FormControlProps {
  options: T[]
  render: (params: OptionsSliderRender<T>) => ReactElement
  onChange?: (selecteds: T[]) => void
  withScroll?: boolean
  'data-testid'?: string
}

export const HookFormCheckOptionsSlider = <T,>({
  name,
  label,
  options,
  onChange,
  className = '',
  render,
  ...props
}: HookFormCheckOptionsSliderProps<T>) => {
  return (
    <HookFormControlWrapper name={name} label={label} className={className}>
      {({ form, field }: HookFormRenderProps) => (
        <CheckOptionsSlider<T>
          options={options}
          onChange={onChange ?? ((selecteds) => form.setFieldValue(name, selecteds))}
          selecteds={field.value as T[]}
          render={render}
          {...props}
        />
      )}
    </HookFormControlWrapper>
  )
}
