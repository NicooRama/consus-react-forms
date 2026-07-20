import type { ReactNode } from 'react'
import { FastField, Field, type FieldInputProps, type FormikProps } from 'formik'

import type { FormControlProps } from '../formControl.props'
import { FormErrorMessage } from '../form-error-message/FormErrorMessage'
import { showFormErrors } from '../../utils/form.utils'

/** Arguments passed to a Formik control's render function. */
export interface FormControlRenderProps<Values = Record<string, unknown>> {
  form: FormikProps<Values>
  field: FieldInputProps<unknown>
}

export interface FormControlWrapperProps extends FormControlProps {
  children: (renderProps: FormControlRenderProps) => ReactNode
  /** Custom error node; when omitted the default `FormErrorMessage` is rendered. */
  errorMessage?: ReactNode
}

export const FormControlWrapper = ({
  label,
  name,
  className = '',
  children,
  errorMessage,
  fast = false,
}: FormControlWrapperProps) => {
  const FormikField = fast ? FastField : Field

  return (
    <div className={className}>
      {label && (
        <label htmlFor={name} className="form-label">
          {label}
        </label>
      )}
      <FormikField name={name}>
        {({ field, form }: FormControlRenderProps) => (
          <div>
            {children({ form, field })}
            {!errorMessage
              ? showFormErrors(form.touched, form.errors, form.submitCount, name) && (
                  <FormErrorMessage>{String(getInError(form.errors, name) ?? '')}</FormErrorMessage>
                )
              : errorMessage}
          </div>
        )}
      </FormikField>
    </div>
  )
}

/** Local dot-path getter for the error value (kept dependency-free). */
function getInError(errors: unknown, name: string): unknown {
  return name.split('.').reduce<unknown>((acc, key) => {
    if (acc == null || typeof acc !== 'object') return undefined
    return (acc as Record<string, unknown>)[key]
  }, errors)
}
