import type { ClipboardEvent, ComponentPropsWithoutRef } from 'react'
import { useFormContext, useWatch } from 'react-hook-form'
import { mobileMediaQuery } from '@consus/react-ui'
import styled from 'styled-components'

import { HookFormInput } from '../hook-form-input/HookFormInput'
import { HookFormInputFile } from '../hook-form-input-file/HookFormInputFile'

const Container = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.sm}px;
  align-items: flex-end;

  div:first-of-type {
    flex-grow: 1;
  }

  ${mobileMediaQuery} {
    span {
      &.with-children {
        width: auto;
        height: 24px;
      }

      .children {
        display: none;
      }
    }
  }
`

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
    <Container {...props}>
      <HookFormInput
        label={input.label}
        name={input.name}
        disabled={!!fileValue}
        onPaste={handlePaste}
      />
      {allowUploadFile && (
        <HookFormInputFile label={file.label} name={file.name} maxSize={maxSize} accept={accept} />
      )}
    </Container>
  )
}
