import type { ReactNode } from 'react'

/**
 * Base props shared by every form control. Each concrete control extends this and
 * ALSO extends the props of the `@consus/react-ui` primitive it wraps, e.g.:
 *
 * ```ts
 * export interface FormInputProps extends FormControlProps, Omit<InputProps, 'name'> {}
 * ```
 *
 * That keeps full IDE autocomplete for the underlying control's props without the
 * legacy `[props: string]: any` index signature.
 */
export interface FormControlProps {
  /** Field name / path in the form state. */
  name: string
  /** Field label. */
  label?: ReactNode
  /** Class applied to the control wrapper. */
  className?: string
  /** Use Formik's `FastField` for performance. Formik controls only. */
  fast?: boolean
  /** Transform the raw string value before it is written to form state. */
  changeHandler?: (value: string) => string
}
