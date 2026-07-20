import type { ComponentProps } from 'react'
import { Typeahead } from '@consus/react-ui'

import type { FormControlProps } from '../formControl.props'
import {
  FormControlWrapper,
  type FormControlRenderProps,
} from '../form-control-wrapper/FormControlWrapper'

/** Options may be plain strings or objects, mirroring react-bootstrap-typeahead. */
export type TypeaheadOption = string | Record<string, unknown>

export interface FormTypeaheadProps<T extends TypeaheadOption = TypeaheadOption>
  extends FormControlProps,
    Omit<
      ComponentProps<typeof Typeahead>,
      | 'options'
      | 'selected'
      | 'defaultSelected'
      | 'onChange'
      | 'onInputChange'
      | 'labelKey'
      | 'id'
      | 'label'
    > {
  handleOnInputChange?: boolean
  autocomplete?: boolean
  onSelect?: (item: T | T[]) => void
  options: T[]
  /** Key read off each option, or a render function returning its label. */
  render: string | ((option: T) => string)
}

export const FormTypeahead = <T extends TypeaheadOption = TypeaheadOption>({
  name,
  label,
  className = '',
  handleOnInputChange = false,
  onSelect = () => {},
  multiple,
  options,
  autocomplete = false,
  render,
  fast,
  inputProps,
  changeHandler: _changeHandler,
  ...props
}: FormTypeaheadProps<T>) => {
  const handleChange =
    (setFieldValue: FormControlRenderProps['form']['setFieldValue']) =>
    (selected: T[]) => {
      const value = (multiple ? selected : selected[0]) as T | T[]
      onSelect(value)
      setFieldValue(name, value)
    }

  const handleInputChange = (
    setFieldValue: FormControlRenderProps['form']['setFieldValue'],
  ) => (handleOnInputChange ? (text: string) => setFieldValue(name, text) : undefined)

  const selectByProps = (value: unknown): T[] => {
    if (!value) return []
    if (Array.isArray(value)) return value as T[]
    return [value as T]
  }

  return (
    <FormControlWrapper name={name} label={label} className={className} fast={fast}>
      {({ form, field }: FormControlRenderProps) => (
        <Typeahead
          className={'form-input-control'}
          id={name}
          options={options}
          labelKey={render as ComponentProps<typeof Typeahead>['labelKey']}
          onInputChange={handleInputChange(form.setFieldValue)}
          onChange={handleChange(form.setFieldValue)}
          onBlur={form.handleBlur(name)}
          selected={selectByProps(field.value)}
          multiple={multiple}
          inputProps={{ autoComplete: autocomplete ? 'on' : 'off', ...inputProps }}
          {...props}
        />
      )}
    </FormControlWrapper>
  )
}
