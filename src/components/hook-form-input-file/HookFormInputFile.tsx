import { useState, type ChangeEvent, type ComponentProps, type ComponentPropsWithoutRef } from 'react'
import { useFormContext, useFormState, get } from 'react-hook-form'
import { IconButton } from '@consus/react-ui'
import { faUpload } from '@fortawesome/free-solid-svg-icons'

import { FormErrorMessage } from '../form-error-message/FormErrorMessage'
import type { HookFormControlWrapperProps } from '../hook-form-control-wrapper/HookFormControlWrapper'
import { cx } from '../../utils/cx'

export interface HookFormInputFileProps
  extends Omit<HookFormControlWrapperProps, 'children'>,
    Omit<ComponentPropsWithoutRef<'input'>, 'name' | 'onChange' | 'children' | 'className'> {
  maxSize?: number
  maxQuantity?: number
  validator?: (files: FileList) => string | boolean
  buttonProps?: Partial<ComponentProps<typeof IconButton>>
  messages?: {
    size: string
    quantity: string
  }
}

export const HookFormInputFile = ({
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
  omitDefaultError: _omitDefaultError,
  ...props
}: HookFormInputFileProps) => {
  const [errorMessage, setErrorMessage] = useState('')
  const { control, setValue } = useFormContext()
  const { errors, touchedFields, submitCount } = useFormState({ control, name })
  const fieldError = get(errors, name)
  const isTouched = !!get(touchedFields, name)
  const showError = (isTouched || submitCount > 0) && !!fieldError

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setErrorMessage('')
    setValue(name, '', { shouldDirty: true, shouldTouch: true })
    const files = e.target.files
    if (!files) return
    if (validator) {
      const message = validator(files)
      if (message !== true && message !== '') {
        setErrorMessage(
          typeof message === 'string' ? message : 'El/los archivos subidos contienen errores',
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
        setValue(name, fileReader.result, { shouldDirty: true, shouldTouch: true })
      }
    }
    fileReader.readAsDataURL(file)
  }

  return (
    <div className={className}>
      <div>
        <label htmlFor={name}>
          <IconButton
            type="button"
            onClick={() => {}}
            icon={faUpload}
            variant="secondary"
            {...buttonProps}
            /* Sin label el botón es solo icono: el gap dejaría un hueco a la derecha.
               Va después del spread para componerse con la clase del consumidor
               en vez de que una la pise a la otra. */
            className={cx(!label && 'gap-0', buttonProps.className)}
          >
            <>
              {!!label && label}
              <input
                type="file"
                name={name}
                id={name}
                accept="image/*"
                hidden
                multiple={maxQuantity > 1}
                onChange={handleChange}
                {...props}
              />
            </>
          </IconButton>
        </label>
        {!ErrorMessage
          ? (showError || errorMessage) && (
              <FormErrorMessage>
                {errorMessage || String(fieldError?.message ?? '')}
              </FormErrorMessage>
            )
          : ErrorMessage}
      </div>
    </div>
  )
}
