import { useState, type ChangeEvent, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import { Field, getIn, type FormikProps } from 'formik'
import { IconButton, type IconButtonProps } from '@consus/react-ui'
import { faUpload } from '@fortawesome/free-solid-svg-icons'

import type { FormControlProps } from '../formControl.props'
import { FormErrorMessage } from '../form-error-message/FormErrorMessage'
import { showFormErrors } from '../../utils/form.utils'
import { cx } from '../../utils/cx'

export interface FormInputFileProps
  extends FormControlProps,
    Omit<ComponentPropsWithoutRef<'input'>, 'name' | 'onChange'> {
  /** Max file size in MB. */
  maxSize?: number
  maxQuantity?: number
  validator?: (files: FileList) => string | boolean
  buttonProps?: Partial<IconButtonProps>
  /** Custom error node; overrides the default `FormErrorMessage`. */
  errorMessage?: ReactNode
  messages?: {
    size: string
    quantity: string
  }
}

/**
 * Solo soporta un archivo por ahora y lo transforma a base64.
 */
export const FormInputFile = ({
  label,
  name,
  className = '',
  maxSize = 2,
  maxQuantity = 1,
  errorMessage: ErrorMessage,
  messages = {
    size: `El archivo especificado debe tener como maximo {maxSize} mb`,
    quantity: `Solo puedes subir {maxQuantity} archivos`,
  },
  validator,
  buttonProps = {},
  fast: _fast,
  changeHandler: _changeHandler,
  ...props
}: FormInputFileProps) => {
  const [errorMessage, setErrorMessage] = useState('')

  const handleChange = (
    e: ChangeEvent<HTMLInputElement>,
    setFieldValue: FormikProps<Record<string, unknown>>['setFieldValue'],
  ) => {
    setErrorMessage('')
    setFieldValue(name, '')
    const files = e.target.files
    if (!files) return
    if (validator) {
      const message = validator(files)
      if (message !== true && message !== '') {
        setErrorMessage(
          typeof message === 'string'
            ? message
            : 'El/los archivos subidos contienen errores',
        )
        return
      }
    }
    const file = files[0]
    if (!file) return
    const fileSize = file.size / 1024 / 1024
    if (files.length > maxQuantity) {
      setErrorMessage(messages.size.replace('{maxSize}', maxSize.toString()))
      return
    }
    if (fileSize >= maxSize) {
      setErrorMessage(messages.size.replace('{maxSize}', maxSize.toString()))
      return
    }
    const fileReader = new FileReader()
    fileReader.onload = () => {
      if (fileReader.readyState === 2) {
        setFieldValue(name, fileReader.result)
      }
    }
    fileReader.readAsDataURL(file)
  }

  return (
    <div className={className}>
      <Field name={name}>
        {({ form }: { form: FormikProps<Record<string, unknown>> }) => (
          <div>
            <label htmlFor={name}>
              <IconButton
                type={'button'}
                icon={faUpload}
                variant={'secondary'}
                {...buttonProps}
                /* Sin label el botón es solo icono: el gap dejaría un hueco a la derecha.
                   Va después del spread para componerse con la clase del consumidor
                   en vez de que una la pise a la otra. */
                className={cx(!label && 'gap-0', buttonProps.className)}
              >
                <>
                  {!!label && label}
                  <input
                    type={'file'}
                    name={name}
                    id={name}
                    accept={'image/*'}
                    hidden
                    multiple={maxQuantity > 1}
                    onChange={(e) => handleChange(e, form.setFieldValue)}
                    {...props}
                  />
                </>
              </IconButton>
            </label>
            {!ErrorMessage
              ? (showFormErrors(form.touched, form.errors, form.submitCount, name) ||
                  errorMessage) && (
                  <FormErrorMessage>
                    {errorMessage || String(getIn(form.errors, name) ?? '')}
                  </FormErrorMessage>
                )
              : ErrorMessage}
          </div>
        )}
      </Field>
    </div>
  )
}
