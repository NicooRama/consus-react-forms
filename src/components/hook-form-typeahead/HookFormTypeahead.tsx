import type { ComponentProps } from 'react'
import { Typeahead } from '@consus/react-ui'

import type { FormControlProps } from '../formControl.props'
import {
  HookFormControlWrapper,
  type HookFormRenderProps,
} from '../hook-form-control-wrapper/HookFormControlWrapper'

type TypeaheadComponentPropTypes = ComponentProps<typeof Typeahead>
type TypeaheadOption = TypeaheadComponentPropTypes['options'][number]

export interface HookFormTypeaheadProps
  extends FormControlProps,
    Omit<TypeaheadComponentPropTypes, 'selected' | 'onChange' | 'onInputChange' | 'id' | 'label'> {
  handleOnInputChange?: boolean
  autocomplete?: boolean
  onSelect?: (item: TypeaheadOption | TypeaheadOption[]) => void
  /** How to render each option — maps to the underlying `labelKey`. */
  render?: TypeaheadComponentPropTypes['labelKey']
}

export const HookFormTypeahead = ({
  name,
  label,
  className = '',
  handleOnInputChange = false,
  onSelect = () => {},
  multiple,
  options,
  autocomplete = false,
  render,
  inputProps,
  ...props
}: HookFormTypeaheadProps) => {
  const selectByProps = (value: unknown): TypeaheadOption[] => {
    if (!value) return []
    if (Array.isArray(value) && value.length > 0) return value as TypeaheadOption[]
    if (!Array.isArray(value)) return [value as TypeaheadOption]
    return []
  }

  return (
    <HookFormControlWrapper name={name} label={label} className={className} omitDefaultError>
      {({ form, field, errorText }: HookFormRenderProps) => (
        <Typeahead
          className="form-input-control"
          id={name}
          options={options}
          labelKey={render}
          onInputChange={
            handleOnInputChange ? (text: string) => form.setFieldValue(name, text) : undefined
          }
          onChange={(selected) => {
            const next = multiple ? selected : selected[0]
            onSelect(next as TypeaheadOption | TypeaheadOption[])
            form.setFieldValue(name, next)
          }}
          onBlur={form.handleBlur(name)}
          selected={selectByProps(field.value)}
          multiple={multiple}
          inputProps={{ autoComplete: autocomplete ? 'on' : 'off', ...inputProps }}
          errorText={errorText}
          {...props}
        />
      )}
    </HookFormControlWrapper>
  )
}
