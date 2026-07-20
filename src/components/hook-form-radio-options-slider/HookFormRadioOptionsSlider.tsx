import type { ReactElement } from 'react'
import { RadioOptionsSlider, type OptionsSliderRender } from '@consus/react-ui'

import type { FormControlProps } from '../formControl.props'
import {
  HookFormControlWrapper,
  type HookFormRenderProps,
} from '../hook-form-control-wrapper/HookFormControlWrapper'

export interface HookFormRadioOptionsSliderProps<T = unknown> extends FormControlProps {
  options: T[]
  render: (params: OptionsSliderRender<T>) => ReactElement
  withScroll?: boolean
  'data-testid'?: string
}

export const HookFormRadioOptionsSlider = <T,>({
  name,
  label,
  options,
  className = '',
  render,
  ...props
}: HookFormRadioOptionsSliderProps<T>) => {
  return (
    <HookFormControlWrapper name={name} label={label} className={className}>
      {({ form, field }: HookFormRenderProps) => (
        <RadioOptionsSlider<T>
          options={options}
          onChange={(option) => form.setFieldValue(name, option)}
          selected={field.value as T}
          render={render}
          {...props}
        />
      )}
    </HookFormControlWrapper>
  )
}
