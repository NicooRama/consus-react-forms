import type { ClipboardEvent, ComponentPropsWithoutRef } from 'react'
import { useFormContext, useWatch } from 'react-hook-form'

import { HookFormInput } from '../hook-form-input/HookFormInput'
import { HookFormInputFile } from '../hook-form-input-file/HookFormInputFile'
import { cx } from '../../utils/cx'

/**
 * En mobile el botón de subir archivo se colapsa a solo icono: la URL y el botón
 * comparten una fila, y con el texto ambos quedan demasiado angostos para usarse.
 *
 * Los selectores apuntan a las clases que emite el `IconButton` de
 * `@consus/react-ui` (`with-children` en el botón, `children` en el `<span>` del
 * texto), que es markup ajeno a este componente.
 */
const CONTAINER = cx(
  'flex items-end gap-2',
  'max-mobile:[&_.with-children]:h-6 max-mobile:[&_.with-children]:w-auto',
  'max-mobile:[&_.children]:hidden',
)

export interface HookFormInputImageProps extends ComponentPropsWithoutRef<'div'> {
  input?: {
    name: string
    label: string
  }
  file?: {
    name: string
    label: string
  }
  maxSize?: number
  allowUploadFile?: boolean
  accept?: string
}

export const HookFormInputImage = ({
  input = {
    label: 'Url Imagen',
    name: 'image.url',
  },
  file = {
    label: 'Subir imagen',
    name: 'image.file',
  },
  maxSize,
  allowUploadFile = true,
  accept,
  className,
  ...props
}: HookFormInputImageProps) => {
  const { control, setValue } = useFormContext()
  const fileValue = useWatch({ control, name: file.name })

  const handlePaste = (event: ClipboardEvent<HTMLInputElement>) => {
    const clipboardData = event.clipboardData
    const items = clipboardData.items

    for (let i = 0; i < items.length; i++) {
      const item = items[i]
      if (!item) continue

      if (item.type.indexOf('image') !== -1) {
        event.preventDefault()
        const pastedFile = item.getAsFile()
        if (pastedFile && allowUploadFile) {
          const reader = new FileReader()
          reader.onload = () => {
            const base64 = reader.result as string
            setValue(file.name, base64, { shouldDirty: true, shouldTouch: true })
            setValue(input.name, '', { shouldDirty: true, shouldTouch: true })
          }
          reader.readAsDataURL(pastedFile)
        }
        break
      }
    }
  }

  return (
    <div className={cx(CONTAINER, className)} {...props}>
      {/* `grow` sobre el campo de URL y no sobre el botón: es el que tiene que
          absorber el ancho sobrante de la fila. */}
      <HookFormInput
        className="grow"
        label={input.label}
        name={input.name}
        disabled={!!fileValue}
        onPaste={handlePaste}
      />
      {allowUploadFile && (
        <HookFormInputFile label={file.label} name={file.name} maxSize={maxSize} accept={accept} />
      )}
    </div>
  )
}
