import type { ReactNode } from 'react'
import {
  Controller,
  useFormContext,
  useFormState,
  get,
  type ControllerFieldState,
} from 'react-hook-form'

import type { FormControlProps } from '../formControl.props'

/** Formik-shaped `form` shim so a single control body works under both adapters. */
export interface HookFormShim {
  values: Record<string, unknown>
  errors: Record<string, unknown>
  touched: Record<string, unknown>
  submitCount: number
  setFieldValue: (fieldName: string, value: unknown) => void
  setFieldTouched: (fieldName: string, isTouched?: boolean) => void
  handleChange: (fieldName: string) => (value: unknown) => void
  handleBlur: (fieldName: string) => () => void
}

export interface HookFormFieldShim {
  name: string
  value: unknown
  onChange: (...event: unknown[]) => void
  onBlur: () => void
}

/** Arguments passed to a react-hook-form control's render function. */
export interface HookFormRenderProps {
  form: HookFormShim
  field: HookFormFieldShim
  fieldState: ControllerFieldState
  errorText?: string
  showError: boolean
}

export interface HookFormControlWrapperProps extends FormControlProps {
  children: (renderProps: HookFormRenderProps) => ReactNode
  /** Kept for API compatibility; the RHF wrapper delegates error display to the control. */
  errorMessage?: ReactNode
  /** Kept for API compatibility; controls pass `errorText` to the underlying primitive. */
  omitDefaultError?: boolean
}

export const HookFormControlWrapper = ({
  label,
  name,
  className = '',
  children,
}: HookFormControlWrapperProps) => {
  const { control, setValue, getValues, trigger } = useFormContext()
  const { errors, touchedFields, submitCount } = useFormState({ control })

  const fieldError = get(errors, name)
  const isTouched = !!get(touchedFields, name)
  const showError = (isTouched || submitCount > 0) && !!fieldError
  const errorText = showError ? String(fieldError?.message ?? '') : undefined

  return (
    <div className={className}>
      {label && (
        <label htmlFor={name} className="form-label">
          {label}
        </label>
      )}
      <Controller
        control={control}
        name={name}
        render={({ field, fieldState, formState }) => {
          const form: HookFormShim = {
            values: getValues(),
            errors: formState.errors as Record<string, unknown>,
            touched: formState.touchedFields as Record<string, unknown>,
            submitCount: formState.submitCount,
            setFieldValue: (fieldName, value) =>
              setValue(fieldName, value, {
                shouldDirty: true,
                shouldTouch: true,
                shouldValidate: formState.submitCount > 0,
              }),
            setFieldTouched: (fieldName) => {
              void trigger(fieldName)
            },
            handleChange: (fieldName) => (value) => {
              const nextValue =
                value && typeof value === 'object' && 'target' in value
                  ? (value as { target: { value: unknown } }).target.value
                  : value
              setValue(fieldName, nextValue, {
                shouldDirty: true,
                shouldTouch: true,
                shouldValidate: formState.submitCount > 0,
              })
            },
            handleBlur: () => () => field.onBlur(),
          }
          const fieldShim: HookFormFieldShim = {
            name: field.name,
            value: field.value,
            onChange: field.onChange,
            onBlur: field.onBlur,
          }
          return <div>{children({ form, field: fieldShim, fieldState, errorText, showError })}</div>
        }}
      />
    </div>
  )
}
